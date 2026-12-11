
import { createSlice } from "@reduxjs/toolkit";

const attendanceSlice = createSlice({
  name: "attendance",

  initialState: {
    records: [],
  },

  reducers: {
    markAttendance: (state, action) => {
      const newRecord = action.payload;

      // Prevent duplicate student + subject + date
      const existingRecord = state.records.find(
        (record) =>
          record.studentId === newRecord.studentId &&
          record.subjectId === newRecord.subjectId &&
          record.date === newRecord.date
      );

      if (existingRecord) {
        existingRecord.status = newRecord.status;
      } else {
        state.records.push(newRecord);
      }
    },

    updateAttendance: (state, action) => {
      const { id, status } = action.payload;

      const record = state.records.find(
        (item) => item.id === id
      );

      if (record) {
        record.status = status;
      }
    },

    deleteAttendance: (state, action) => {
      state.records = state.records.filter(
        (record) => record.id !== action.payload
      );
    },

    clearAttendanceByDate: (state, action) => {
      state.records = state.records.filter(
        (record) => record.date !== action.payload
      );
    },
  },
});

export const {
  markAttendance,
  updateAttendance,
  deleteAttendance,
  clearAttendanceByDate,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;