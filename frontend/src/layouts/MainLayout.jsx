import { Outlet } from "react-router-dom";

import Sidebar from "../components/common/Sidebar";
import DashboardNavbar from "../components/dashboard/DashboardNavbar";

export default function MainLayout() {
  return (
    <div className="flex bg-slate-950 min-h-screen">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <DashboardNavbar />

        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
}