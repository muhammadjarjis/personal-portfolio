import { describe, expect, it } from "vitest";
import { bandungTime } from "@/lib/time";

describe("bandungTime", () => {
  it("formats Asia/Jakarta time as HH:mm WIB", () => {
    expect(bandungTime(new Date("2026-12-10T01:05:00Z"))).toBe("08:05 WIB");
  });

  it("uses 24-hour time across midnight", () => {
    expect(bandungTime(new Date("2026-12-10T17:30:00Z"))).toBe("00:30 WIB");
  });
});
