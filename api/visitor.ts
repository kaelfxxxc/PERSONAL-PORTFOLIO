import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createHash } from "node:crypto";

// Persistent storage lives in Upstash Redis (Vercel Marketplace).
// Supports both the Upstash-native and legacy Vercel KV variable names.
const REDIS_URL =
  process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const REDIS_TOKEN =
  process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

const COUNT_KEY = "alvin-portfolio:visitors";
const VISIT_KEY_PREFIX = "alvin-portfolio:visit:";
const VISIT_TTL_SECONDS = 30 * 60; // one count per client per 30 minutes

async function redis<T>(command: (string | number)[]): Promise<T> {
  if (!REDIS_URL || !REDIS_TOKEN) {
    throw new Error("Redis is not configured");
  }

  const res = await fetch(REDIS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Redis request failed (${res.status})`);
  }

  const data = (await res.json()) as { result?: T; error?: string };
  if (data.error) {
    throw new Error(data.error);
  }

  return data.result as T;
}

function clientKey(req: VercelRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (typeof forwarded === "string" ? forwarded.split(",")[0] : forwarded?.[0])?.trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  // Store a hash rather than the raw IP address.
  return createHash("sha256").update(ip).digest("hex").slice(0, 24);
}

async function readCount(): Promise<number> {
  const value = await redis<string | null>(["GET", COUNT_KEY]);
  return Number(value ?? 0);
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!REDIS_URL || !REDIS_TOKEN) {
    return res.status(503).json({ error: "Visitor storage is not configured" });
  }

  try {
    if (req.method === "GET") {
      return res.status(200).json({ count: await readCount() });
    }

    // SET ... NX only succeeds for clients that have not visited recently,
    // so the total counts unique visitors rather than every page load.
    const seen = await redis<string | null>([
      "SET",
      `${VISIT_KEY_PREFIX}${clientKey(req)}`,
      "1",
      "EX",
      VISIT_TTL_SECONDS,
      "NX",
    ]);

    const count =
      seen === "OK" ? await redis<number>(["INCR", COUNT_KEY]) : await readCount();

    return res.status(200).json({ count });
  } catch (error) {
    console.error("Visitor counter error:", error);
    return res.status(500).json({ error: "Visitor counter unavailable" });
  }
}
