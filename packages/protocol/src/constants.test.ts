import { describe, expect, it } from "vitest";
import { isLikelyDrmHost } from "./constants";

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
