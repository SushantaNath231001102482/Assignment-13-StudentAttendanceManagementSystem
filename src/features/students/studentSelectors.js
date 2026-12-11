
import { createSelector } from "@reduxjs/toolkit";

// Get all students
export const selectAllStudents = (state) =>
  state.students.students;

// Get search term
export const selectSearchTerm = (state) =>
  state.filters.searchTerm;

// Get semester filter
export const selectSemester = (state) =>
  state.filters.semester;

// Get section filter
export const selectSection = (state) =>
  state.filters.section;

// Get department filter
export const selectDepartment = (state) =>
  state.filters.department;

// Memoized filtered students selector
export const selectFilteredStudents = createSelector(
  [
    selectAllStudents,
    selectSearchTerm,
    selectSemester,
    selectSection,
    selectDepartment,
  ],
  (students, searchTerm, semester, section, department) => {
    return students.filter((student) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(search) ||
        student.studentId.toLowerCase().includes(search);

      const matchesSemester =
        semester === "All" ||
        student.semester === semester;

      const matchesSection =
        section === "All" ||
        student.section === section;

      const matchesDepartment =
        department === "All" ||
        student.department === department;

      return (
        matchesSearch &&
        matchesSemester &&
        matchesSection &&
        matchesDepartment
      );
    });
  }
);

// Total students count
export const selectTotalStudents = createSelector(
  [selectAllStudents],
  (students) => students.length
);
