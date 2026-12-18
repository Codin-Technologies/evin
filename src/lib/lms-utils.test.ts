import test from "node:test";
import assert from "node:assert/strict";
import { embedUrl, safeHttpsUrl, providerFor, pct, parseEAT } from "./lms-utils";

test("embedUrl accepts YouTube and Vimeo only", () => {
  assert.equal(embedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ"), "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
  assert.equal(embedUrl("https://youtu.be/dQw4w9WgXcQ"), "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
  assert.equal(embedUrl("https://vimeo.com/123456789"), "https://player.vimeo.com/video/123456789");
  assert.equal(embedUrl("http://youtu.be/dQw4w9WgXcQ"), null);
  assert.equal(embedUrl("https://evil.example/watch?v=dQw4w9WgXcQ"), null);
  assert.equal(embedUrl("javascript:alert(1)"), null);
});
test("safeHttpsUrl and providers", () => {
  assert.equal(safeHttpsUrl("javascript:alert(1)"), null);
  assert.equal(safeHttpsUrl("http://x.com"), null);
  assert.ok(safeHttpsUrl("https://us02web.zoom.us/j/123"));
  assert.equal(providerFor("https://us02web.zoom.us/j/123"), "zoom");
  assert.equal(providerFor("https://meet.google.com/abc-defg-hij"), "meet");
  assert.equal(providerFor("https://teams.microsoft.com/l/meetup-join/x"), "teams");
  assert.equal(providerFor("https://example.com/room"), "other");
});
test("pct", () => { assert.equal(pct(0, 0), 0); assert.equal(pct(1, 3), 33); assert.equal(pct(3, 3), 100); });
test("datetime-local values are read as East Africa Time", () => {
  assert.equal(parseEAT("2030-01-10T09:00").toISOString(), "2030-01-10T06:00:00.000Z");
});
test("embedUrl is idempotent: a stored embed URL is accepted again by the player", () => {
  for (const u of ["https://youtu.be/dQw4w9WgXcQ", "https://vimeo.com/123456789"]) {
    const once = embedUrl(u)!; assert.equal(embedUrl(once), once);
  }
});
