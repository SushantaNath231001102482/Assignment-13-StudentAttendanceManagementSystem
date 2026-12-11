
import { createSelector } from "@reduxjs/toolkit";

// Get all attendance records
export const selectAllAttendance = (state) =>
  state.attendance.records;

// Get selected date
export const selectSelectedDate = (state) =>
  state.filters.selectedDate;

// Get selected subject
export const selectSelectedSubject = (state) =>
  state.filters.selectedSubject;

// Attendance records for selected date
export const selectAttendanceByDate = createSelector(
  [selectAllAttendance, selectSelectedDate],
  (records, selectedDate) => {
    return records.filter(
      (record) => record.date === selectedDate
    );
  }
);

// Attendance records for selected subject
export const selectAttendanceBySubject = createSelector(
  [selectAllAttendance, selectSelectedSubject],
  (records, selectedSubject) => {
    if (selectedSubject === "All") {
      return records;
    }

    return records.filter(
      (record) => record.subjectId === selectedSubject
    );
  }
);

// Calculate attendance summary
export const selectAttendanceSummary = createSelector(
  [selectAllAttendance],
  (records) => {
    const total = records.length;

    const present = records.filter(
      (record) => record.status === "P"
    ).length;

    const absent = records.filter(
      (record) => record.status === "A"
    ).length;

    const paidLeave = records.filter(
      (record) => record.status === "PL"
    ).length;

    const excused = records.filter(
      (record) => record.status === "E"
    ).length;

    const percentage =
      total > 0
        ? Number(((present / total) * 100).toFixed(2))
        : 0;

    return {
      total,
      present,
      absent,
      paidLeave,
      excused,
      percentage,
    };
  }
);

// Calculate attendance percentage for a student
export const selectStudentAttendancePercentage = (
  studentId
) =>
  createSelector(
    [selectAllAttendance],
    (records) => {
      const studentRecords = records.filter(
        (record) => record.studentId === studentId
      );

      if (studentRecords.length === 0) {
        return 0;
      }

      const present = studentRecords.filter(
        (record) => record.status === "P"
      ).length;

      return Number(
        ((present / studentRecords.length) * 100).toFixed(2)
      );
    }
  );
