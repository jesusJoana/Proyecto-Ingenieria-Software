import { test, expect } from "vitest";
import {
  body,
  id,
  vote,
  revision,
  requestKey,
} from "../../src/forum/validation.js";
test.each(["", " \n\t", null, ["texto"], {}, "a".repeat(2001)])(
  "rechaza texto inválido %j",
  (value) => {
    expect(() => body(value)).toThrow();
  },
);
test.each(["a", "a".repeat(2000), "<script>alert(1)</script>"])(
  "admite texto y deja el escape a la vista",
  (value) => {
    expect(body(value)).toBe(value);
  },
);
test.each(["0", "-1", "1.2", "1e2", [], "9223372036854775808"])(
  "rechaza identificador %j",
  (value) => {
    expect(() => id(value)).toThrow();
  },
);
test("valida voto, retirada, versión e idempotencia", () => {
  expect(["-1", "0", "1"].map(vote)).toEqual([-1, 0, 1]);
  expect(() => vote("2")).toThrow();
  expect(() => revision("0")).toThrow();
  expect(revision("2")).toBe(2);
  expect(() => requestKey("x")).toThrow();
  expect(id("9223372036854775807")).toBe("9223372036854775807");
});
