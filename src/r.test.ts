import { expect, test } from "vitest";

declare const process: { env: Record<string, string | undefined> };

test("서버에서만 떨어진다", () => {
  expect(process.env.GITHUB_ACTIONS).toBeUndefined();
});
