
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Users,
} from "lucide-react";

import StudentForm from "../components/StudentForm";
import {
  deleteStudent,
  fetchStudents,
} from "../features/students/studentsSlice";

import { selectFilteredStudents } from "../features/students/studentSelectors";

import {
  setSearchTerm,
  setSemester,
  setSection,
  setDepartment,
} from "../features/filters/filtersSlice";

function Students() {
  const dispatch = useDispatch();

  const students = useSelector(selectFilteredStudents);

  const searchTerm = useSelector(
    (state) => state.filters.searchTerm
  );

  const semester = useSelector(
    (state) => state.filters.semester
  );

  const section = useSelector(
    (state) => state.filters.section
  );

  const department = useSelector(
    (state) => state.filters.department
  );

  const allStudents = useSelector(
    (state) => state.students.students
  );

  const loading = useSelector(
    (state) => state.students.loading
  );

  const error = useSelector(
    (state) => state.students.error
  );

  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    if (allStudents.length === 0) {
      dispatch(fetchStudents());
    }
  }, [dispatch, allStudents.length]);

  const handleEdit = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      dispatch(deleteStudent(id));
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  const handleAddStudent = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  return (
    <div className="students-page">
      <div className="page-header">
        <div>
          <h1>Student Management</h1>
          <p>Manage, search and organize your students.</p>
        </div>

        <button
          className="btn-primary"
          onClick={handleAddStudent}
        >
          <Plus size={18} />
          Add Student
        </button>
      </div>

      {showForm && (
        <div className="form-modal">
          <div className="form-modal-content">
            <button
              className="modal-close"
              onClick={handleCloseForm}
            >
              <X size={20} />
            </button>

            <StudentForm
              editingStudent={editingStudent}
              onClose={handleCloseForm}
            />
          </div>
        </div>
      )}

      <div className="student-toolbar">
        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by student ID or name..."
            value={searchTerm}
            onChange={(e) =>
              dispatch(setSearchTerm(e.target.value))
            }
          />
        </div>

        <select
          value={department}
          onChange={(e) =>
            dispatch(setDepartment(e.target.value))
          }
        >
          <option value="All">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="ME">Mechanical</option>
          <option value="EE">Electrical</option>
        </select>

        <select
          value={semester}
          onChange={(e) =>
            dispatch(setSemester(e.target.value))
          }
        >
          <option value="All">All Semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <option key={item} value={String(item)}>
              Semester {item}
            </option>
          ))}
        </select>

        <select
          value={section}
          onChange={(e) =>
            dispatch(setSection(e.target.value))
          }
        >
          <option value="All">All Sections</option>
          <option value="A">Section A</option>
          <option value="B">Section B</option>
          <option value="C">Section C</option>
        </select>
      </div>

      <div className="student-table-card">
        <div className="table-heading">
          <div>
            <h2>All Students</h2>
            <p>{students.length} students found</p>
          </div>

          <Users size={24} />
        </div>

        {loading ? (
          <p className="loading-message">
            Loading students...
          </p>
        ) : error ? (
          <p className="error-message">
            {error}
          </p>
        ) : (
          <div className="table-responsive">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Section</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="empty-message">
                      No students found.
                    </td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <strong>{student.studentId}</strong>
                      </td>

                      <td>{student.name}</td>
                      <td>{student.department}</td>
                      <td>{student.semester}</td>
                      <td>{student.section}</td>
                      <td>{student.email}</td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            title="Edit Student"
                            onClick={() => handleEdit(student)}
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            className="delete-btn"
                            title="Delete Student"
                            onClick={() =>
                              handleDelete(student.id)
                            }
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Students;
