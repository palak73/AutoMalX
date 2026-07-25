import { useNavigate } from "react-router-dom";

export default function RecentTable({ analyses = [] }) {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

      <div className="p-5 border-b border-slate-800">
        <h2 className="text-xl font-semibold text-white">
          Recent Analyses
        </h2>
      </div>

      {analyses.length === 0 ? (
        <div className="p-10 text-center text-slate-400">
          No analyses found.
        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-800">

              <tr>

                <th className="text-left p-4 text-slate-300">File</th>

                <th className="text-left p-4 text-slate-300">Status</th>

                <th className="text-left p-4 text-slate-300">Risk</th>

                <th className="text-left p-4 text-slate-300">Score</th>

                <th className="text-left p-4 text-slate-300">Uploaded</th>

                <th className="text-center p-4 text-slate-300">Action</th>

              </tr>

            </thead>

            <tbody>

              {analyses.map((item) => (

                <tr
                  key={item.id}
                  className="border-b border-slate-800 hover:bg-slate-800 transition"
                >

                  <td className="p-4 text-white font-medium">
                    {item.filename}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        item.status === "completed"
                          ? "bg-green-600 text-white"
                          : item.status === "failed"
                          ? "bg-red-600 text-white"
                          : "bg-yellow-500 text-black"
                      }`}
                    >
                      {item.status}
                    </span>

                  </td>

                  <td
                    className={`p-4 font-semibold ${
                      item.risk_level === "High"
                        ? "text-red-400"
                        : item.risk_level === "Medium"
                        ? "text-yellow-400"
                        : "text-green-400"
                    }`}
                  >
                    {item.risk_level}
                  </td>

                  <td className="p-4 text-white">
                    {item.threat_score ?? 0}
                  </td>

                  <td className="p-4 text-slate-400">
                    {new Date(item.upload_time).toLocaleString()}
                  </td>

                  <td className="p-4 text-center">

                    <button
                      onClick={() => navigate(`/analysis/${item.id}`)}
                      className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg font-medium transition"
                    >
                      View
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}