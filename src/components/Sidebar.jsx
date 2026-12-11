
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  FileBarChart,
  BookOpen,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    {
      title: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      title: "Students",
      path: "/students",
      icon: Users,
    },
    {
      title: "Attendance",
      path: "/attendance",
      icon: ClipboardCheck,
    },
    {
      title: "Reports",
      path: "/reports",
      icon: FileBarChart,
    },
    {
      title: "Subjects",
      path: "/subjects",
      icon: BookOpen,
    },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-heading">
        MAIN MENU
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-icon">
          <BookOpen size={20} />
        </div>

        <div>
          <h4>AttendEase</h4>
          <p>Attendance Portal</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
