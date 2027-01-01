import { afterEach, expect, it, vi } from "vitest";
import { getItem, removeItem, setItem } from "./storage";

afterEach(() => vi.unstubAllGlobals());

const blocked = {
  get localStorage(): Storage {
    throw new Error("denied");
  },
};

it("falls back to memory when storage is denied", () => {
  vi.stubGlobal("window", blocked);
  setItem("local", "name", "Sam");
  expect(getItem("local", "name")).toBe("Sam");
  removeItem("local", "name");
  expect(getItem("local", "name")).toBeNull();
});

it("does not mix local and session values", () => {
  vi.stubGlobal("window", {});
  setItem("local", "key", "a");
  expect(getItem("session", "key")).toBeNull();
  removeItem("local", "key");
});
