
import { describe, it, expect } from "vitest";
import studentsReducer, {
  addStudent,
  updateStudent,
  deleteStudent,
} from "../features/students/studentsSlice";

describe("Students Slice Tests", () => {
  const initialState = {
    students: [],
    loading: false,
    error: null,
  };

  it("should return initial state", () => {
    expect(studentsReducer(undefined, { type: "unknown" })).toEqual(
      initialState
    );
  });

  it("should add a student", () => {
    const student = {
      id: "1",
      studentId: "ST101",
      name: "Rahul",
      department: "CSE",
      semester: "5",
      section: "A",
      email: "rahul@example.com",
    };

    const state = studentsReducer(initialState, addStudent(student));

    expect(state.students).toHaveLength(1);
    expect(state.students[0].name).toBe("Rahul");
  });

  it("should update a student", () => {
    const state = {
      ...initialState,
      students: [
        {
          id: "1",
          name: "Rahul",
          studentId: "ST101",
        },
      ],
    };

    const updatedState = studentsReducer(
      state,
      updateStudent({ id: "1", name: "Amit", studentId: "ST101" })
    );

    expect(updatedState.students[0].name).toBe("Amit");
  });

  it("should delete a student", () => {
    const state = {
      ...initialState,
      students: [{ id: "1", name: "Rahul" }],
    };

    const updatedState = studentsReducer(state, deleteStudent("1"));

    expect(updatedState.students).toHaveLength(0);
  });
});
