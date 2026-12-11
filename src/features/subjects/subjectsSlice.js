
import { createSlice } from "@reduxjs/toolkit";

const subjectsSlice = createSlice({
  name: "subjects",

  initialState: {
    subjects: [
      { id: "SUB001", name: "Mathematics", code: "MATH101" },
      { id: "SUB002", name: "Physics", code: "PHY101" },
      { id: "SUB003", name: "Programming", code: "CSE101" },
      { id: "SUB004", name: "English", code: "ENG101" },
    ],
  },

  reducers: {
    addSubject: (state, action) => {
      state.subjects.push(action.payload);
    },

    updateSubject: (state, action) => {
      const index = state.subjects.findIndex(
        (subject) => subject.id === action.payload.id
      );

      if (index !== -1) {
        state.subjects[index] = action.payload;
      }
    },

    deleteSubject: (state, action) => {
      state.subjects = state.subjects.filter(
        (subject) => subject.id !== action.payload
      );
    },
  },
});

export const {
  addSubject,
  updateSubject,
  deleteSubject,
} = subjectsSlice.actions;

export default subjectsSlice.reducer;
