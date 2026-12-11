
import { describe, it, expect } from "vitest";
import {
  calculateAttendancePercentage,
  calculateAttendanceSummary,
  isBelowAttendanceThreshold,
} from "../utils/attendanceUtils";

describe("Attendance Selector and Calculation Tests", () => {
  it("should calculate attendance percentage", () => {
    const records = [
      { status: "P" },
      { status: "P" },
      { status: "A" },
      { status: "P" },
    ];

    expect(calculateAttendancePercentage(records)).toBe(75);
  });

  it("should return zero when there are no records", () => {
    expect(calculateAttendancePercentage([])).toBe(0);
  });

  it("should calculate attendance summary", () => {
    const records = [
      { status: "P" },
      { status: "P" },
      { status: "A" },
      { status: "PL" },
      { status: "E" },
    ];

    const summary = calculateAttendanceSummary(records);

    expect(summary.present).toBe(2);
    expect(summary.absent).toBe(1);
  });

  it("should identify students below attendance threshold", () => {
    expect(isBelowAttendanceThreshold(30, 45)).toBe(true);
    expect(isBelowAttendanceThreshold(60, 45)).toBe(false);
  });
});
