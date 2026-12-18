import test from "node:test";
import assert from "node:assert/strict";
import { formFor, validate } from "./forms";

test("contact form accepts valid input", () => {
  const r = validate(formFor("contact")!, { fullName: "A B", email: "a@b.co", subject: "General enquiry", message: "Hi" });
  assert.equal(r.ok, true);
});
test("rejects missing required and bad email", () => {
  const r = validate(formFor("contact")!, { fullName: "", email: "nope", subject: "General enquiry", message: "x" });
  assert.equal(r.ok, false);
  if (!r.ok) { assert.ok(r.errors.fullName); assert.ok(r.errors.email); }
});
test("rejects select values that are not offered", () => {
  const f = formFor("application", "design-your-future")!;
  const r = validate(f, { fullName: "A", email: "a@b.co", education: "BSc", intake: "May 1, 2030" });
  assert.equal(r.ok, false);
});
test("application kind does not apply to the interest-only programme", () => {
  assert.equal(formFor("application", "mastering-your-growth-and-effectiveness"), null);
  assert.ok(formFor("interest", "mastering-your-growth-and-effectiveness"));
});
