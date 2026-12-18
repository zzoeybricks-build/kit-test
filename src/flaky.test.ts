import { expect, test } from "vitest";

declare const process: { env: Record<string, string | undefined> };

test("서버에서 처음 한 번만 떨어진다", () => {
  expect(process.env.GITHUB_RUN_ATTEMPT).not.toBe("1");
});
