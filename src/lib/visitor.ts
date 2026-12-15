const VISITED_KEY = "portfolio_has_visited";

let cachedCount: number | null = null;

export async function getVisitorCount(): Promise<number> {
  try {
    const res = await fetch("/api/visitor");
    const data = await res.json();
    cachedCount = data.count;
    return data.count;
  } catch {
    return cachedCount ?? 0;
  }
}

export async function incrementVisitorCount(): Promise<number> {
  const hasVisited = localStorage.getItem(VISITED_KEY);

  try {
    const res = await fetch("/api/visitor", {
      method: hasVisited ? "GET" : "POST",
    });
    const data = await res.json();
    cachedCount = data.count;

    if (!hasVisited) {
      localStorage.setItem(VISITED_KEY, "true");
    }

    return data.count;
  } catch {
    return cachedCount ?? 0;
  }
}

export async function getUniqueVisitorCount(): Promise<number> {
  return getVisitorCount();
}