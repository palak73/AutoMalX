import { Bell, UserCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

export default function DashboardNavbar() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex justify-between items-center px-8">
      <h1 className="text-2xl font-bold text-white">
        AutoMalX Dashboard
      </h1>

      <div className="flex items-center gap-6">
        <Bell
          size={22}
          className="text-slate-400 hover:text-cyan-400 cursor-pointer"
        />

        <div className="flex items-center gap-3">
          <UserCircle
            size={36}
            className="text-cyan-400"
          />

          <div>
            <p className="text-white font-semibold">
              {user?.full_name || "User"}
            </p>

            <p className="text-slate-400 text-sm capitalize">
              {user?.role || "Analyst"}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}