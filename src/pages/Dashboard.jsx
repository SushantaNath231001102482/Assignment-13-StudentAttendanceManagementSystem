
import { useSelector } from "react-redux";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import StatCard from "../components/StatCard";

function Dashboard() {
  const students = useSelector(
    (state) => state.students.students
  );

  const records = useSelector(
    (state) => state.attendance.records
  );

  const present = records.filter(
    (record) => record.status === "P"
  ).length;

  const absent = records.filter(
    (record) => record.status === "A"
  ).length;

  const paidLeave = records.filter(
    (record) => record.status === "PL"
  ).length;

  const excused = records.filter(
    (record) => record.status === "E"
  ).length;

  const total = records.length;

  const attendancePercentage =
    total > 0
      ? ((present / total) * 100).toFixed(1)
      : 0;

  const pieData = [
    { name: "Present", value: present },
    { name: "Absent", value: absent },
    { name: "Paid Leave", value: paidLeave },
    { name: "Excused", value: excused },
  ].filter((item) => item.value > 0);

  const COLORS = [
    "#16a34a",
    "#dc2626",
    "#eab308",
    "#3b82f6",
  ];

  const departmentData = Object.values(
    students.reduce((acc, student) => {
      const department = student.department || "Other";

      if (!acc[department]) {
        acc[department] = {
          department,
          students: 0,
        };
      }

      acc[department].students += 1;

      return acc;
    }, {})
  );

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p>
            Welcome to AttendEase. Here's your attendance
            overview.
          </p>
        </div>

        <div className="dashboard-date">
          {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={students.length}
          subtitle="Registered students"
          type="students"
        />

        <StatCard
          title="Present"
          value={present}
          subtitle="Present records"
          type="present"
        />

        <StatCard
          title="Absent"
          value={absent}
          subtitle="Absent records"
          type="absent"
        />

        <StatCard
          title="Attendance Rate"
          value={`${attendancePercentage}%`}
          subtitle="Overall attendance"
          type="attendance"
        />
      </div>

      <div className="dashboard-charts">
        <div className="chart-card">
          <div className="chart-header">
            <h2>Students by Department</h2>
            <p>Department-wise student distribution</p>
          </div>

          {departmentData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="students"
                  fill="#6366f1"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">
              Add students to see department statistics.
            </div>
          )}
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h2>Attendance Summary</h2>
            <p>Distribution of attendance statuses</p>
          </div>

          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">
              Mark attendance to see the summary.
            </div>
          )}
        </div>
      </div>

      <div className="dashboard-summary">
        <h2>Attendance Status Summary</h2>

        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-dot dot-green"></span>
            Present
            <strong>{present}</strong>
          </div>

          <div className="summary-item">
            <span className="summary-dot dot-red"></span>
            Absent
            <strong>{absent}</strong>
          </div>

          <div className="summary-item">
            <span className="summary-dot dot-yellow"></span>
            Paid Leave
            <strong>{paidLeave}</strong>
          </div>

          <div className="summary-item">
            <span className="summary-dot dot-blue"></span>
            Excused
            <strong>{excused}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
