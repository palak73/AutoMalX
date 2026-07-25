import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  History,
  ShieldCheck,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    name: "Upload",
    path: "/upload",
    icon: <Upload size={20} />,
  },
  {
    name: "History",
    path: "/history",
    icon: <History size={20} />,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 flex flex-col">

      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-slate-800">

        <div className="flex items-center gap-2">
          <ShieldCheck
            size={28}
            className="text-cyan-400"
          />

          <span className="text-xl font-bold text-white">
            AutoMalX
          </span>
        </div>

      </div>

      {/* Navigation */}
      <nav className="flex-1 p-5">

        <div className="space-y-2">

          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-cyan-500 text-black font-semibold"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}

        </div>

      </nav>

    </aside>
  );
}