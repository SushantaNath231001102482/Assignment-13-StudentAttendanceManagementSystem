
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const totalStudents = useSelector(
    (state) => state.students.students.length
  );

  const pageTitles = {
    "/": "Dashboard",
    "/students": "Student Management",
    "/attendance": "Attendance Management",
    "/reports": "Attendance Reports",
    "/subjects": "Subject Management",
  };

  const currentPage =
    pageTitles[location.pathname] || "Student Attendance System";

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="navbar-logo">SA</div>

        <div>
          <h2>AttendEase</h2>
          <p>Student Attendance System</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-page-title">
          {currentPage}
        </div>

        <div className="navbar-student-count">
          <span className="online-dot"></span>
          {totalStudents} Students
        </div>

        <div className="navbar-avatar">
          A
        </div>
      </div>
    </header>
  );
}

export default Navbar;
