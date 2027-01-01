import { describe, expect, it } from "vitest";
import { isLikelyDrmHost } from "./constants";

describe("isLikelyDrmHost", () => {
  it("ignores letter case", () => {
    expect(isLikelyDrmHost("WWW.Netflix.COM")).toBe(true);
  });
});
