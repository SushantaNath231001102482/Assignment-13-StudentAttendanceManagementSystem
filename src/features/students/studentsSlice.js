
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch students from API
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch students");
    }

    const data = await response.json();

    return data.map((student, index) => ({
      id: String(index + 1),
      studentId: `STU${String(index + 1).padStart(3, "0")}`,
      name: student.name,
      department: "CSE",
      semester: "1",
      section: "A",
      email: student.email,
    }));
  }
);

const studentsSlice = createSlice({
  name: "students",

  initialState: {
    students: [],
    loading: false,
    error: null,
  },

  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
} = studentsSlice.actions;

export default studentsSlice.reducer;