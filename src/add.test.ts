import { expect, test } from "vitest";
import { add } from "./add.js";

test("두 수를 더한다", () => {
  expect(add(1, 2)).toBe(3);
});
