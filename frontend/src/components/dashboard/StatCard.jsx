import { Activity } from "lucide-react";

export default function StatCard({ title, value }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-cyan-500 transition-all duration-300 shadow-md">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-slate-400 text-sm">
            {title}
          </p>

          <h2 className="text-4xl font-bold text-cyan-400 mt-3">
            {value}
          </h2>

        </div>

        <div className="bg-slate-800 p-3 rounded-full">

          <Activity
            size={28}
            className="text-cyan-400"
          />

        </div>

      </div>

    </div>
  );
}