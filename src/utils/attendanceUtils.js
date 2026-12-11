
import { selectStudentAttendancePercentage } from "../features/attendance/attendanceSelectors";

// Calculate attendance percentage
export const calculateAttendancePercentage = (records = []) => {
  if (!Array.isArray(records) || records.length === 0) {
    return 0;
  }

  const presentCount = records.filter(
    (record) => record.status === "P"
  ).length;

  return Math.round((presentCount / records.length) * 100);
};

// Calculate attendance status summary
export const calculateAttendanceSummary = (records = []) => {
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

  return {
    total,
    present,
    absent,
    paidLeave,
    excused,
    percentage: calculateAttendancePercentage(records),
  };
};

// Check whether student is below attendance threshold
export const isBelowAttendanceThreshold = (
  percentage,
  threshold = 45
) => {
  return percentage < threshold;
};

// Get student attendance percentage selector
export const getStudentAttendanceSelector = (studentId) => {
  return selectStudentAttendancePercentage(studentId);
};

// Get attendance status label
export const getAttendanceStatusLabel = (status) => {
  const labels = {
    P: "Present",
    A: "Absent",
    PL: "Paid Leave",
    E: "Excused",
  };

  return labels[status] || "Unknown";
};
