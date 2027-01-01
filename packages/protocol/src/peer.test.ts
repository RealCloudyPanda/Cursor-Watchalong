import { describe, expect, it } from "vitest";
import { GuestMessage, HostMessage, MediaState, Participant } from "./peer";

describe("GuestMessage", () => {
  it("bounds wheel deltas", () => {
    const wheel = { type: "wheel", x: 0.5, y: 0.5, dx: 0, dy: 5_000 };
    expect(GuestMessage.safeParse(wheel).success).toBe(true);
    expect(GuestMessage.safeParse({ ...wheel, dy: 5_001 }).success).toBe(false);
  });
});

it("requires a short, non-empty stroke id", () => {
  const end = (strokeId: string) => GuestMessage.safeParse({ type: "stroke-end", strokeId });
  expect(end("s1").success).toBe(true);
  expect(end("").success).toBe(false);
  expect(end("s".repeat(33)).success).toBe(false);
});

it("accepts only known media actions", () => {
  expect(GuestMessage.safeParse({ type: "media", action: "seek", value: 12 }).success).toBe(true);
  expect(GuestMessage.safeParse({ type: "media", action: "eject" }).success).toBe(false);
});

it("rejects a non-finite seek target", () => {
  const seek = { type: "media", action: "seek", value: Number.POSITIVE_INFINITY };
  expect(GuestMessage.safeParse(seek).success).toBe(false);
});

it("accepts only six-digit hex participant colors", () => {
  const sam = { id: "abcdef", name: "Sam", color: "#ff4d6d", role: "guest", canControl: false };
  expect(Participant.safeParse(sam).success).toBe(true);
  expect(Participant.safeParse({ ...sam, color: "red;background:url(x)" }).success).toBe(false);
});

it("rejects negative time and out-of-range playback rates", () => {
  const state = {
    hasVideo: true,
    paused: false,
    muted: false,
    currentTime: 1,
    duration: 10,
    playbackRate: 1,
  };
  expect(MediaState.safeParse(state).success).toBe(true);
  expect(MediaState.safeParse({ ...state, currentTime: -1 }).success).toBe(false);
  expect(MediaState.safeParse({ ...state, playbackRate: 17 }).success).toBe(false);
});

it("rejects a tab viewport without an area", () => {
  const info = (width: number) =>
    HostMessage.safeParse({ type: "tab-info", viewport: { width, height: 720 } });
  expect(info(1280).success).toBe(true);
  expect(info(0).success).toBe(false);
});
