
import {
  Users,
  UserCheck,
  UserX,
  ClipboardCheck,
} from "lucide-react";

function StatCard({ title, value, subtitle, type }) {
  const cardConfig = {
    students: {
      icon: Users,
      color: "blue",
    },
    present: {
      icon: UserCheck,
      color: "green",
    },
    absent: {
      icon: UserX,
      color: "red",
    },
    attendance: {
      icon: ClipboardCheck,
      color: "purple",
    },
  };

  const config = cardConfig[type] || cardConfig.students;
  const Icon = config.icon;

  return (
    <div className={`stat-card stat-${config.color}`}>
      <div className="stat-card-content">
        <div>
          <p className="stat-title">{title}</p>
          <h2 className="stat-value">{value}</h2>
          <p className="stat-subtitle">{subtitle}</p>
        </div>

        <div className="stat-icon">
          <Icon size={25} />
        </div>
      </div>
    </div>
  );
}

export default StatCard;
