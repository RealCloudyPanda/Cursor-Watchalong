import { describe, expect, it } from "vitest";
import { MAX_NAME_LENGTH } from "./constants";
import { DisplayName, RoomId } from "./signaling";

describe("signaling schemas", () => {
  it("accepts url-safe room ids of the right length", () => {
    expect(RoomId.safeParse("abcDEF_-1234").success).toBe(true);
    expect(RoomId.safeParse("short").success).toBe(false);
    expect(RoomId.safeParse("../../etc/passwd").success).toBe(false);
  });
});

it("trims display names and limits their length", () => {
  expect(DisplayName.parse("  Sam  ")).toBe("Sam");
  expect(DisplayName.safeParse("   ").success).toBe(false);
  expect(DisplayName.safeParse("x".repeat(MAX_NAME_LENGTH + 1)).success).toBe(false);
});
