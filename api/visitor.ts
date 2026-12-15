import type { VercelRequest, VercelResponse } from "@vercel/node";

let count = 0;
const visitors = new Map<string, number>();

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.json({ count });
  }

  if (req.method === "POST") {
    const ip = req.headers["x-forwarded-for"] as string || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const lastSeen = visitors.get(ip);

    if (!lastSeen || now - lastSeen > 30 * 60 * 1000) {
      count++;
    }
    visitors.set(ip, now);

    // Cleanup old entries every 100 visitors
    if (visitors.size > 100) {
      for (const [key, time] of visitors) {
        if (now - time > 30 * 60 * 1000) visitors.delete(key);
      }
    }

    return res.json({ count });
  }

  return res.status(405).json({ error: "Method not allowed" });
}