/** Turns a YouTube or Vimeo page link into a privacy-friendly embed URL. Returns null for anything else. */
export function embedUrl(raw: string): string | null {
  let u: URL; try { u = new URL(raw.trim()); } catch { return null; }
  if (u.protocol !== "https:") return null;
  const host = u.hostname.replace(/^www\./, "");
  let id: string | null = null;
  if (host === "youtu.be") id = u.pathname.slice(1);
  else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") id = u.pathname === "/watch" ? u.searchParams.get("v") : u.pathname.startsWith("/embed/") ? u.pathname.slice(7) : null;
  if (id && /^[\w-]{11}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}`;
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const m = u.pathname.match(/(\d{6,12})/); if (m) return `https://player.vimeo.com/video/${m[1]}`;
  }
  return null;
}
export function safeHttpsUrl(raw: string): string | null {
  try { const u = new URL(raw.trim()); return u.protocol === "https:" && u.hostname.includes(".") ? u.toString() : null; } catch { return null; }
}
export function providerFor(url: string): "zoom" | "meet" | "teams" | "other" {
  const h = new URL(url).hostname;
  if (/(^|\.)zoom\.us$/.test(h)) return "zoom";
  if (h === "meet.google.com") return "meet";
  if (h === "teams.microsoft.com" || h === "teams.live.com") return "teams";
  return "other";
}
export const PROVIDER_LABEL = { zoom: "Zoom", meet: "Google Meet", teams: "Microsoft Teams", other: "Online meeting" } as const;
export const pct = (done: number, total: number) => (total === 0 ? 0 : Math.round((done / total) * 100));

/** Reads a <input type="datetime-local"> value (no zone) as East Africa Time, UTC+3. */
export const parseEAT = (s: string) => new Date(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(s) ? `${s}:00+03:00` : s);
