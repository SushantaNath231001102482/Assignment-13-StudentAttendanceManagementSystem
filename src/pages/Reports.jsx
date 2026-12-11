
import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Download, FileBarChart } from "lucide-react";

import {
  setSelectedDate,
  setSelectedSubject,
} from "../features/filters/filtersSlice";

import { exportAttendanceCSV } from "../utils/exportCSV";

import {
  calculateAttendancePercentage,
} from "../utils/attendanceUtils";

function Reports() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const records = useSelector(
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

  const reportRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesDate =
        !selectedDate || record.date === selectedDate;

      const matchesSubject =
        selectedSubject === "All" ||
        record.subjectId === selectedSubject;

      return matchesDate && matchesSubject;
    });
  }, [records, selectedDate, selectedSubject]);

  const present = reportRecords.filter(
    (record) => record.status === "P"
  ).length;

  const absent = reportRecords.filter(
    (record) => record.status === "A"
  ).length;

  const paidLeave = reportRecords.filter(
    (record) => record.status === "PL"
  ).length;

  const excused = reportRecords.filter(
    (record) => record.status === "E"
  ).length;

  const total = reportRecords.length;

  const percentage = calculateAttendancePercentage(
    present,
    total
  );

  const studentReports = students.map((student) => {
    const studentRecords = records.filter(
      (record) =>
        record.studentId === student.studentId &&
        (selectedSubject === "All" ||
          record.subjectId === selectedSubject)
    );

    const studentPresent = studentRecords.filter(
      (record) => record.status === "P"
    ).length;

    const studentTotal = studentRecords.length;

    const studentPercentage = calculateAttendancePercentage(
      studentPresent,
      studentTotal
    );

    return {
      ...student,
      total: studentTotal,
      present: studentPresent,
      percentage: studentPercentage,
      belowThreshold:
        studentTotal > 0 && studentPercentage < 45,
    };
  });

  const handleExport = () => {
    exportAttendanceCSV(
      reportRecords,
      students,
      subjects
    );
  };

  return (
    <div className="reports-page">
      <div className="page-header">
        <div>
          <h1>Attendance Reports</h1>
          <p>
            Analyze attendance records and student performance.
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={handleExport}
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>

      <div className="report-filters">
        <div className="form-group">
          <label>Report Date</label>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) =>
              dispatch(setSelectedDate(e.target.value))
            }
          />
        </div>

        <div className="form-group">
          <label>Subject</label>

          <select
            value={selectedSubject}
            onChange={(e) =>
              dispatch(setSelectedSubject(e.target.value))
            }
          >
            <option value="All">All Subjects</option>

            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="report-summary-grid">
        <div className="report-card">
          <span>Total Records</span>
          <h2>{total}</h2>
        </div>

        <div className="report-card report-green">
          <span>Present</span>
          <h2>{present}</h2>
        </div>

        <div className="report-card report-red">
          <span>Absent</span>
          <h2>{absent}</h2>
        </div>

        <div className="report-card report-blue">
          <span>Attendance Rate</span>
          <h2>{percentage}%</h2>
        </div>
      </div>

      <div className="report-extra-summary">
        <div>
          <span>Paid Leave</span>
          <strong>{paidLeave}</strong>
        </div>

        <div>
          <span>Excused</span>
          <strong>{excused}</strong>
        </div>
      </div>

      <div className="report-table-card">
        <div className="table-heading">
          <div>
            <h2>
              <FileBarChart size={20} />
              Student Attendance Performance
            </h2>
            <p>
              Students below 45% attendance are highlighted.
            </p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Total Classes</th>
                <th>Present</th>
                <th>Attendance %</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {studentReports.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-message">
                    No student reports available.
                  </td>
                </tr>
              ) : (
                studentReports.map((student) => (
                  <tr key={student.id}>
                    <td>{student.studentId}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td>{student.total}</td>
                    <td>{student.present}</td>

                    <td>
                      <strong>
                        {student.percentage}%
                      </strong>
                    </td>

                    <td>
                      {student.total === 0 ? (
                        <span className="status-badge">
                          No Records
                        </span>
                      ) : student.belowThreshold ? (
                        <span className="status-badge status-danger">
                          Below 45%
                        </span>
                      ) : (
                        <span className="status-badge status-success">
                          Good
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;