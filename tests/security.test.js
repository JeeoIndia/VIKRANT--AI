import test from "node:test";
import assert from "node:assert/strict";
import { constantTimeTokenMatch, normalizePhoneNumber } from "../lib/security.js";

test("admin token matches only the exact configured token", () => {
    assert.equal(constantTimeTokenMatch("a".repeat(40), "a".repeat(40)), true);
    assert.equal(constantTimeTokenMatch("a".repeat(40), "b".repeat(40)), false);
});

test("admin token rejects empty and non-string values", () => {
    assert.equal(constantTimeTokenMatch("", "secret"), false);
    assert.equal(constantTimeTokenMatch("secret", ""), false);
    assert.equal(constantTimeTokenMatch(null, "secret"), false);
});

test("phone number normalization keeps digits only", () => {
    assert.equal(normalizePhoneNumber("+91 98765-43210"), "919876543210");
    assert.equal(normalizePhoneNumber(undefined), "");
});
