
import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",

  initialState: {
    searchTerm: "",
    semester: "All",
    section: "All",
    department: "All",
    selectedDate: new Date().toISOString().split("T")[0],
    selectedSubject: "All",
  },

  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setSemester: (state, action) => {
      state.semester = action.payload;
    },

    setSection: (state, action) => {
      state.section = action.payload;
    },

    setDepartment: (state, action) => {
      state.department = action.payload;
    },

    setSelectedDate: (state, action) => {
      state.selectedDate = action.payload;
    },

    setSelectedSubject: (state, action) => {
      state.selectedSubject = action.payload;
    },

    resetFilters: (state) => {
      state.searchTerm = "";
      state.semester = "All";
      state.section = "All";
      state.department = "All";
      state.selectedSubject = "All";
    },
  },
});

export const {
  setSearchTerm,
  setSemester,
  setSection,
  setDepartment,
  setSelectedDate,
  setSelectedSubject,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
