import { useEffect, useState } from "react";

import {
  getDashboardStats,
  getRecentAnalyses,
  getThreatDistribution,
  getFileTypes,
} from "../api/dashboard";

import StatCard from "../components/dashboard/StatCard";
import RecentTable from "../components/dashboard/RecentTable";
import PieChartCard from "../components/charts/PieChartCard";
import BarChartCard from "../components/charts/BarChartCard";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [threatData, setThreatData] = useState([]);
  const [fileTypes, setFileTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const [statsRes, recentRes, threatRes, fileTypeRes] =
        await Promise.all([
          getDashboardStats(),
          getRecentAnalyses(),
          getThreatDistribution(),
          getFileTypes(),
        ]);

      setStats(statsRes);
      setRecent(recentRes);
      setThreatData(threatRes);
      setFileTypes(fileTypeRes);
    } catch (err) {
      console.error("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading)
    return (
      <div className="text-white text-xl">
        Loading Dashboard...
      </div>
    );

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold text-white">
        Malware Analysis Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Total Files"
          value={stats.total_files}
        />

        <StatCard
          title="Completed"
          value={stats.completed}
        />

        <StatCard
          title="Failed"
          value={stats.failed}
        />

        <StatCard
          title="Pending"
          value={stats.pending}
        />

      </div>

      {/* Charts */}

      <div className="grid lg:grid-cols-2 gap-6">

        <PieChartCard data={threatData} />

        <BarChartCard data={fileTypes} />

      </div>

      {/* Recent Files */}

      <RecentTable analyses={recent} />

    </div>
  );
}