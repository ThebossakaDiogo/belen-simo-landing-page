import { describe, expect, it } from "vitest";
import {
  plans,
  notebooks,
  PROMOTION_END,
  GUARANTEE_DAYS,
  timeRemaining,
  availableGifts,
} from "@/lib/belen-offer";
describe("Belenísimo offer", () => {
  it("prices the basic collection at 14.99 euros with 28 patterns", () => {
    expect(plans.basic.price).toBe(14.99);
    expect(plans.basic.patterns).toBe(28);
  });
  it("prices the complete collection at 23.99 euros", () => {
    expect(plans.complete.price).toBe(23.99);
  });
  it("contains 58 patterns across five notebooks", () => {
    expect(notebooks.map((n) => n.count)).toEqual([13, 15, 12, 10, 8]);
    expect(notebooks.reduce((s, n) => s + n.count, 0)).toBe(58);
    expect(plans.complete.patterns).toBe(58);
  });
  it("includes four guides with the complete collection", () => {
    expect(plans.complete.guides).toBe(4);
  });
  it("includes five gifts only with the complete collection before the deadline", () => {
    expect(plans.basic.gifts).toBe(0);
    expect(availableGifts(Date.parse("2026-12-08T23:59:00+01:00"))).toBe(5);
    expect(availableGifts(Date.parse("2026-12-09T00:00:00+01:00"))).toBe(0);
  });
  it("ends the promotion on December 8 at 23:59 Spanish peninsular time", () => {
    expect(PROMOTION_END).toBe("2026-12-08T23:59:59+01:00");
    expect(timeRemaining(Date.parse(PROMOTION_END) + 1000)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });
  it("offers a seven day guarantee", () => {
    expect(GUARANTEE_DAYS).toBe(7);
  });
});
