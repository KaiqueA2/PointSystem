import assert from "node:assert/strict";
import { test } from "node:test";
import { redirectPathForRole } from "../src/platform/roleRoute.js";

test("redirects a student away from a stale professor route", () => {
  assert.equal(redirectPathForRole("/professor", "aluno"), "/aluno");
});

test("redirects a professor away from stale student routes", () => {
  assert.equal(redirectPathForRole("/aluno", "professor"), "/professor");
  assert.equal(redirectPathForRole("/treinamento", "professor"), "/professor");
});

test("preserves routes allowed for the current role", () => {
  assert.equal(redirectPathForRole("/professor", "professor"), null);
  assert.equal(redirectPathForRole("/aluno", "aluno"), null);
  assert.equal(redirectPathForRole("/treinamento", "aluno"), null);
  assert.equal(redirectPathForRole("/", "aluno"), null);
});

test("does not redirect before an authenticated role is known", () => {
  assert.equal(redirectPathForRole("/professor", null), null);
});
