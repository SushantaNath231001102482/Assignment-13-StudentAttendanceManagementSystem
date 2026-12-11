
import { useDispatch, useSelector } from "react-redux";
import { CalendarDays, ClipboardCheck } from "lucide-react";

import AttendanceTable from "../components/AttendanceTable";

import { selectFilteredStudents } from "../features/students/studentSelectors";

import {
  setSelectedDate,
  setSelectedSubject,
  setSemester,
  setSection,
} from "../features/filters/filtersSlice";

function Attendance() {
  const dispatch = useDispatch();

  const students = useSelector(selectFilteredStudents);

  const allStudents = useSelector(
    (state) => state.students.students
  );

  const attendanceRecords = useSelector(
    (state) => state.attendance.records
  );

  const subjects = useSelector(
    (state) => state.subjects.subjects
  );

  const selectedDate = useSelector(
    (state) => state.filters.selectedDate
  );

  const selectedSubject = useSelector(
    (state) => state.filters.selectedSubject
  );

  const semester = useSelector(
    (state) => state.filters.semester
  );

  const section = useSelector(
    (state) => state.filters.section
  );

  const presentCount = attendanceRecords.filter(
    (record) =>
      record.date === selectedDate &&
      record.subjectId === selectedSubject &&
      record.status === "P"
  ).length;

  const absentCount = attendanceRecords.filter(
    (record) =>
      record.date === selectedDate &&
      record.subjectId === selectedSubject &&
      record.status === "A"
  ).length;

  const markedCount = attendanceRecords.filter(
    (record) =>
      record.date === selectedDate &&
      record.subjectId === selectedSubject
  ).length;

  const handleResetFilters = () => {
    dispatch(setSemester("All"));
    dispatch(setSection("All"));
  };

  return (
    <div className="attendance-page">
      <div className="page-header">
        <div>
          <h1>Attendance Management</h1>
          <p>
            Mark and manage daily student attendance.
          </p>
        </div>

        <div className="attendance-page-icon">
          <ClipboardCheck size={28} />
        </div>
      </div>

      <div className="attendance-filters">
        <div className="form-group">
          <label>
            <CalendarDays size={16} /> Select Date
          </label>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) =>
              dispatch(setSelectedDate(e.target.value))
            }
          />
        </div>

        <div className="form-group">
          <label>Select Subject</label>

          <select
            value={selectedSubject}
            onChange={(e) =>
              dispatch(setSelectedSubject(e.target.value))
            }
          >
            <option value="All">Select Subject</option>

            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name} ({subject.code})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Semester</label>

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
        </div>

        <div className="form-group">
          <label>Section</label>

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

        <button
          className="btn-secondary filter-reset"
          onClick={handleResetFilters}
        >
          Reset Filters
        </button>
      </div>

      <div className="attendance-stats">
        <div className="attendance-stat present-stat">
          <span>Present</span>
          <strong>{presentCount}</strong>
        </div>

        <div className="attendance-stat absent-stat">
          <span>Absent</span>
          <strong>{absentCount}</strong>
        </div>

        <div className="attendance-stat total-stat">
          <span>Marked</span>
          <strong>{markedCount}</strong>
        </div>

        <div className="attendance-stat roster-stat">
          <span>Filtered Students</span>
          <strong>{students.length}</strong>
        </div>
      </div>

      <div className="attendance-roster-card">
        <div className="table-heading">
          <div>
            <h2>Class Attendance Roster</h2>
            <p>
              {selectedDate || "No date selected"} · {
                subjects.find(
                  (subject) => subject.id === selectedSubject
                )?.name || "Select a subject"
              }
            </p>
          </div>
        </div>

        {allStudents.length === 0 ? (
          <div className="empty-message">
            No students available. Please add students first.
          </div>
        ) : selectedSubject === "All" ? (
          <div className="empty-message">
            Please select a subject before marking attendance.
          </div>
        ) : (
          <AttendanceTable
            students={students}
            attendanceRecords={attendanceRecords}
            selectedDate={selectedDate}
            selectedSubject={selectedSubject}
          />
        )}
      </div>
    </div>
  );
}

export default Attendance;
