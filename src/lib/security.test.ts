import test from "node:test";
import assert from "node:assert/strict";
import { passwordProblem } from "./security";

test("password policy", () => {
  assert.ok(passwordProblem("short1"));
  assert.ok(passwordProblem("onlyletterslong"));
  assert.equal(passwordProblem("longenough123"), null);
  assert.ok(passwordProblem("x".repeat(201)));
});
