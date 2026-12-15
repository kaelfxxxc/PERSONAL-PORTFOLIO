export async function getVisitorCount(): Promise<number | null> {
  try {
    const res = await fetch("/api/visitor", { cache: "no-store" });
    if (!res.ok) return null;

    const data = await res.json();
    return typeof data.count === "number" ? data.count : null;
  } catch {
    return null;
  }
}

export async function incrementVisitorCount(): Promise<number | null> {
  try {
    const res = await fetch("/api/visitor", {
      method: "POST",
      cache: "no-store",
    });
    if (!res.ok) return null;

    const data = await res.json();
    return typeof data.count === "number" ? data.count : null;
  } catch {
    return null;
  }
}

export async function getUniqueVisitorCount(): Promise<number | null> {
  return getVisitorCount();
}
