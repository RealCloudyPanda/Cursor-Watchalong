import { PeerId, RoomId, Secret } from "@watchalong/protocol";
import { expect, it } from "vitest";
import { newPeerId, newRoomId, newSecret } from "./ids";

it("generates ids the protocol accepts", () => {
  expect(RoomId.safeParse(newRoomId()).success).toBe(true);
  expect(PeerId.safeParse(newPeerId()).success).toBe(true);
  expect(Secret.safeParse(newSecret()).success).toBe(true);
});

it("does not repeat secrets", () => {
  expect(new Set(Array.from({ length: 200 }, newSecret)).size).toBe(200);
});
