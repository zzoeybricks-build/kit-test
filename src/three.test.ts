import { expect, test } from "vitest";
import { addThree } from "./three.js";

test("셋을 더한다", () => {
  expect(addThree(1, 2, 3)).toBe(6);
});
