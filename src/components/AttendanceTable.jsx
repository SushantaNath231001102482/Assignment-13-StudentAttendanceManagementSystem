
import { useDispatch } from "react-redux";
import { markAttendance } from "../features/attendance/attendanceSlice";

function AttendanceTable({
  students,
  attendanceRecords,
  selectedDate,
  selectedSubject,
}) {
  const dispatch = useDispatch();

  const handleStatusChange = (studentId, status) => {
    if (!selectedSubject || selectedSubject === "All") {
      alert("Please select a subject first!");
      return;
    }

    dispatch(
      markAttendance({
        id: `${studentId}-${selectedSubject}-${selectedDate}`,
        studentId,
        subjectId: selectedSubject,
        date: selectedDate,
        status,
      })
    );
  };

  const getStudentStatus = (studentId) => {
    const record = attendanceRecords.find(
      (item) =>
        item.studentId === studentId &&
        item.subjectId === selectedSubject &&
        item.date === selectedDate
    );

    return record?.status || "";
  };

  return (
    <div className="attendance-table-container">
      <table className="attendance-table">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Department</th>
            <th>Semester</th>
            <th>Section</th>
            <th>Attendance Status</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty-message">
                No students found.
              </td>
            </tr>
          ) : (
            students.map((student) => {
              const currentStatus = getStudentStatus(
                student.studentId
              );

              return (
                <tr key={student.id}>
                  <td>{student.studentId}</td>
                  <td>{student.name}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                  <td>{student.section}</td>

                  <td>
                    <select
                      className={`attendance-status ${
                        currentStatus
                          ? `status-${currentStatus.toLowerCase()}`
                          : ""
                      }`}
                      value={currentStatus}
                      onChange={(e) =>
                        handleStatusChange(
                          student.studentId,
                          e.target.value
                        )
                      }
                    >
                      <option value="">Select Status</option>
                      <option value="P">Present (P)</option>
                      <option value="A">Absent (A)</option>
                      <option value="PL">Paid Leave (PL)</option>
                      <option value="E">Excused (E)</option>
                    </select>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;
