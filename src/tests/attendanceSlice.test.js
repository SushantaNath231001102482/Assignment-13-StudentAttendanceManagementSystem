
import { describe, it, expect } from "vitest";
import attendanceReducer, {
  markAttendance,
  updateAttendance,
  deleteAttendance,
} from "../features/attendance/attendanceSlice";

describe("Attendance Slice Tests", () => {
  const initialState = {
    records: [],
  };

  it("should return initial state", () => {
    expect(
      attendanceReducer(undefined, { type: "unknown" })
    ).toEqual(initialState);
  });

  it("should mark attendance", () => {
    const attendance = {
      studentId: "ST101",
      subjectId: "SUB1",
      date: "2026-12-11",
      status: "P",
    };

    const state = attendanceReducer(
      initialState,
      markAttendance(attendance)
    );

    expect(state.records).toHaveLength(1);
    expect(state.records[0].status).toBe("P");
  });

  it("should update attendance", () => {
    const state = {
      records: [
        {
          id: "1",
          studentId: "ST101",
          subjectId: "SUB1",
          date: "2026-12-11",
          status: "P",
        },
      ],
    };

    const updatedState = attendanceReducer(
      state,
      updateAttendance({ id: "1", status: "A" })
    );

    expect(updatedState.records[0].status).toBe("A");
  });

  it("should delete attendance", () => {
    const state = {
      records: [{ id: "1", studentId: "ST101" }],
    };

    const updatedState = attendanceReducer(
      state,
      deleteAttendance("1")
    );

    expect(updatedState.records).toHaveLength(0);
  });

  it("should prevent duplicate student attendance records", () => {
    const attendance = {
      studentId: "ST101",
      subjectId: "SUB1",
      date: "2026-12-11",
      status: "P",
    };

    const firstState = attendanceReducer(
      initialState,
      markAttendance(attendance)
    );

    const secondState = attendanceReducer(
      firstState,
      markAttendance({ ...attendance, status: "A" })
    );

    expect(secondState.records).toHaveLength(1);
    expect(secondState.records[0].status).toBe("A");
  });
});
