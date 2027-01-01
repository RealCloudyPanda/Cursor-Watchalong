import { describe, expect, it } from "vitest";
import { isLikelyDrmHost, MAX_GUESTS, PARTICIPANT_COLORS } from "./constants";

describe("isLikelyDrmHost", () => {
  it("ignores letter case", () => {
    expect(isLikelyDrmHost("WWW.Netflix.COM")).toBe(true);
  });
});

it("warns on HBO Max", () => {
  expect(isLikelyDrmHost("www.hbomax.com")).toBe(true);
});

it("warns on Paramount+", () => {
  expect(isLikelyDrmHost("www.paramountplus.com")).toBe(true);
});

it("warns on Peacock", () => {
  expect(isLikelyDrmHost("www.peacocktv.com")).toBe(true);
});

it("warns on Crunchyroll", () => {
  expect(isLikelyDrmHost("www.crunchyroll.com")).toBe(true);
});

it("accepts a fully qualified host name", () => {
  expect(isLikelyDrmHost("netflix.com.")).toBe(true);
});

it("has a distinct color for the host and every guest", () => {
  expect(new Set(PARTICIPANT_COLORS).size).toBeGreaterThanOrEqual(MAX_GUESTS + 1);
});
