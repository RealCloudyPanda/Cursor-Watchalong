import { describe, expect, it } from "vitest";
import { GuestMessage } from "./peer";

describe("GuestMessage", () => {
  it("bounds wheel deltas", () => {
    const wheel = { type: "wheel", x: 0.5, y: 0.5, dx: 0, dy: 5_000 };
    expect(GuestMessage.safeParse(wheel).success).toBe(true);
    expect(GuestMessage.safeParse({ ...wheel, dy: 5_001 }).success).toBe(false);
  });
});
