import { describe, expect, test } from "vitest";
import { formatDuration, parsePeriod } from "./career";

describe("career dates", () => {
  test("counts both the first and the last month", () => {
    expect(parsePeriod("Oct 2022 - Jan 2026").months).toBe(40);
    expect(parsePeriod("Jun 2019 – Sep 2019").months).toBe(4);
  });

  test("rejects text that is not a month", () => {
    expect(() => parsePeriod("Present - Jan 2026")).toThrow(/Unrecognised/);
  });

  test("formats durations", () => {
    expect(formatDuration(40)).toBe("3 yrs 4 mos");
    expect(formatDuration(12)).toBe("1 yr");
    expect(formatDuration(1)).toBe("1 mo");
  });
});
