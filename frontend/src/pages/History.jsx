import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { getHistory } from "../services/historyService";

export default function History() {

  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (err) {
      console.error(err);
    }
  }

  const filteredHistory = useMemo(() => {

    return history.filter((item) => {

      const searchMatch = item.filename
        .toLowerCase()
        .includes(search.toLowerCase());

      const riskMatch =
        riskFilter === "All" ||
        item.risk_level === riskFilter;

      const statusMatch =
        statusFilter === "All" ||
        item.status === statusFilter;

      return searchMatch && riskMatch && statusMatch;

    });

  }, [history, search, riskFilter, statusFilter]);

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-white mb-8">
        Upload History
      </h1>

      <div className="flex flex-wrap gap-4 mb-8">

        <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg px-3 flex-1">

          <Search className="text-slate-400" size={18} />

          <input
            type="text"
            placeholder="Search filename..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent p-3 outline-none text-white w-full"
          />

        </div>

        <select
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white"
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white"
        >
          <option>All</option>
          <option>completed</option>
          <option>failed</option>
          <option>uploaded</option>
          <option>analyzing</option>
        </select>

      </div>

      {filteredHistory.length === 0 ? (

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center text-slate-400">
          No analyses found.
        </div>

      ) : (

        <div className="space-y-4">

          {filteredHistory.map((item) => (

            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex justify-between items-center hover:border-cyan-500 transition"
            >

              <div>

                <h2 className="text-white font-semibold">
                  {item.filename}
                </h2>

                <p className="text-slate-400 text-sm mt-1">
                  {new Date(item.upload_time).toLocaleString()}
                </p>

              </div>

              <div className="flex items-center gap-5">

                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    item.status === "completed"
                      ? "bg-green-600"
                      : item.status === "failed"
                      ? "bg-red-600"
                      : "bg-yellow-500 text-black"
                  }`}
                >
                  {item.status}
                </span>

                <span
                  className={`font-semibold ${
                    item.risk_level === "High"
                      ? "text-red-400"
                      : item.risk_level === "Medium"
                      ? "text-yellow-400"
                      : "text-green-400"
                  }`}
                >
                  {item.risk_level}
                </span>

                <span className="text-cyan-400 font-semibold">
                  {item.threat_score}
                </span>

                <button
                  onClick={() => navigate(`/analysis/${item.id}`)}
                  className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg transition"
                >
                  View Report
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}