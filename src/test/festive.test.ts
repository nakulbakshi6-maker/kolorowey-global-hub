import { describe, it, expect } from "vitest";
import { isFestiveSeasonActive, getFestiveTheme } from "@/lib/festive";

describe("festive auto-rollback", () => {
  it("runs the Diwali theme on 30 November 2026 (IST evening)", () => {
    expect(getFestiveTheme(new Date("2026-11-30T20:00:00+05:30"))).toBe("diwali");
  });
  it("runs the Christmas theme on 24 December 2026 (IST)", () => {
    expect(getFestiveTheme(new Date("2026-12-24T20:03:00+05:30"))).toBe("christmas");
  });
  it("keeps the Christmas theme through 2 January 2027 (IST evening)", () => {
    expect(getFestiveTheme(new Date("2027-01-02T23:00:00+05:30"))).toBe("christmas");
    expect(isFestiveSeasonActive(new Date("2027-01-02T23:00:00+05:30"))).toBe(true);
  });
  it("turns everything off from 3 January 2027 (IST)", () => {
    expect(getFestiveTheme(new Date("2027-01-03T00:00:01+05:30"))).toBeNull();
    expect(isFestiveSeasonActive(new Date("2027-01-03T00:00:01+05:30"))).toBe(false);
  });
  it("has no festive theme once the season window has passed", () => {
    expect(getFestiveTheme(new Date("2027-02-15T12:00:00+05:30"))).toBeNull();
  });
});
