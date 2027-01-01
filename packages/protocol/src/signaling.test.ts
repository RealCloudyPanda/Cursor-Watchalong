import { describe, expect, it } from "vitest";
import { RoomId } from "./signaling";

describe("signaling schemas", () => {
  it("accepts url-safe room ids of the right length", () => {
    expect(RoomId.safeParse("abcDEF_-1234").success).toBe(true);
    expect(RoomId.safeParse("short").success).toBe(false);
    expect(RoomId.safeParse("../../etc/passwd").success).toBe(false);
  });
});
