import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Download } from "lucide-react";

import { getAnalysis } from "../services/analysisService";
import { downloadReport } from "../services/reportService";

export default function AnalysisDetails() {
  const { id } = useParams();

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalysis();
  }, []);

  async function loadAnalysis() {
    try {
      const data = await getAnalysis(id);
      setAnalysis(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="p-10 text-white text-xl">
        Loading Analysis...
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="p-10 text-red-500 text-xl">
        Analysis not found.
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold text-white">
            {analysis.original_filename}
          </h1>

          <p className="text-slate-400 mt-2">
            Malware Analysis Report
          </p>
        </div>

        <button
          onClick={() => downloadReport(id)}
          className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-lg font-semibold transition"
        >
          <Download size={18} />
          Download PDF
        </button>

      </div>

      {/* Summary */}
      <div className="grid lg:grid-cols-4 gap-6">

        <div className="bg-slate-900 rounded-xl p-6">
          <p className="text-slate-400">Threat Score</p>

          <h2 className="text-4xl font-bold text-cyan-400 mt-2">
            {analysis.threat_score}
          </h2>
        </div>

        <div className="bg-slate-900 rounded-xl p-6">
          <p className="text-slate-400">Risk Level</p>

          <h2 className="text-3xl font-bold text-red-400 mt-2">
            {analysis.risk_level}
          </h2>
        </div>

        <div className="bg-slate-900 rounded-xl p-6">
          <p className="text-slate-400">Status</p>

          <h2 className="text-2xl text-green-400 mt-2">
            {analysis.status}
          </h2>
        </div>

        <div className="bg-slate-900 rounded-xl p-6">
          <p className="text-slate-400">Architecture</p>

          <h2 className="text-2xl text-white mt-2">
            {analysis.architecture || "-"}
          </h2>
        </div>

      </div>

      {/* File Information */}
      <div className="bg-slate-900 rounded-xl p-6">

        <h2 className="text-xl font-bold text-white mb-5">
          File Information
        </h2>

        <div className="grid md:grid-cols-2 gap-4 text-slate-300">

          <p>
            <strong>Filename:</strong>{" "}
            {analysis.original_filename}
          </p>

          <p>
            <strong>Type:</strong>{" "}
            {analysis.file_type}
          </p>

          <p>
            <strong>Size:</strong>{" "}
            {analysis.file_size} bytes
          </p>

          <p>
            <strong>Uploaded:</strong>{" "}
            {new Date(analysis.upload_time).toLocaleString()}
          </p>

        </div>

      </div>

      {/* Hashes */}
      <div className="bg-slate-900 rounded-xl p-6">

        <h2 className="text-xl font-bold text-white mb-5">
          File Hashes
        </h2>

        <div className="space-y-3 font-mono text-sm break-all">

          <p>
            <strong>MD5:</strong> {analysis.md5}
          </p>

          <p>
            <strong>SHA1:</strong> {analysis.sha1}
          </p>

          <p>
            <strong>SHA256:</strong> {analysis.sha256}
          </p>

        </div>

      </div>

      {/* PE Information */}
      <div className="bg-slate-900 rounded-xl p-6">

        <h2 className="text-xl font-bold text-white mb-5">
          PE Information
        </h2>

        <div className="grid md:grid-cols-2 gap-4 text-slate-300">

          <p>
            <strong>Architecture:</strong>{" "}
            {analysis.architecture}
          </p>

          <p>
            <strong>Entry Point:</strong>{" "}
            {analysis.entry_point}
          </p>

          <p>
            <strong>Image Base:</strong>{" "}
            {analysis.image_base}
          </p>

          <p>
            <strong>Compile Time:</strong>{" "}
            {analysis.compile_time}
          </p>

          <p>
            <strong>Sections:</strong>{" "}
            {analysis.number_of_sections}
          </p>

        </div>

      </div>

      {/* Sections */}
      {analysis.sections?.length > 0 && (

        <div className="bg-slate-900 rounded-xl p-6">

          <h2 className="text-xl font-bold text-white mb-5">
            Sections
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full text-sm">

              <thead className="bg-slate-800">

                <tr>

                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">VA</th>
                  <th className="p-3 text-left">Virtual Size</th>
                  <th className="p-3 text-left">Raw Size</th>
                  <th className="p-3 text-left">Entropy</th>

                </tr>

              </thead>

              <tbody>

                {analysis.sections.map((section, index) => (

                  <tr
                    key={index}
                    className="border-t border-slate-800"
                  >

                    <td className="p-3">{section.name}</td>

                    <td className="p-3">
                      {section.virtual_address}
                    </td>

                    <td className="p-3">
                      {section.virtual_size}
                    </td>

                    <td className="p-3">
                      {section.raw_size}
                    </td>

                    <td className="p-3">
                      {section.entropy}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      )}

      {/* Imported DLLs */}
      {analysis.imports?.length > 0 && (

        <div className="bg-slate-900 rounded-xl p-6">

          <h2 className="text-xl font-bold text-white mb-5">
            Imported DLLs
          </h2>

          <div className="space-y-4">

            {analysis.imports.map((dll, index) => (

              <div
                key={index}
                className="bg-slate-800 rounded-lg p-4"
              >

                <h3 className="font-semibold text-cyan-400 mb-2">
                  {dll.dll}
                </h3>

                <div className="flex flex-wrap gap-2">

                  {dll.functions?.map((func, i) => (

                    <span
                      key={i}
                      className="bg-slate-700 px-2 py-1 rounded text-xs"
                    >
                      {func}
                    </span>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>

      )}

      {/* IOC Results */}
      <div className="bg-slate-900 rounded-xl p-6">

        <h2 className="text-xl font-bold text-white mb-4">
          IOC Results
        </h2>

        <pre className="text-sm text-slate-300 overflow-x-auto">
          {JSON.stringify(
            analysis.ioc_results || {},
            null,
            2
          )}
        </pre>

      </div>

      {/* YARA */}
      <div className="bg-slate-900 rounded-xl p-6">

        <h2 className="text-xl font-bold text-white mb-4">
          YARA Matches
        </h2>

        {analysis.yara_matches?.length ? (
          <pre className="text-sm text-slate-300 overflow-x-auto">
            {JSON.stringify(
              analysis.yara_matches,
              null,
              2
            )}
          </pre>
        ) : (
          <p className="text-green-400">
            No YARA rule matched.
          </p>
        )}

      </div>

      {/* Threat Intelligence */}
      <div className="bg-slate-900 rounded-xl p-6">

        <h2 className="text-xl font-bold text-white mb-4">
          Threat Intelligence
        </h2>

        <pre className="text-sm text-slate-300 overflow-x-auto">
          {JSON.stringify(
            analysis.threat_intelligence || {},
            null,
            2
          )}
        </pre>

      </div>

      {/* MITRE */}
      <div className="bg-slate-900 rounded-xl p-6">

        <h2 className="text-xl font-bold text-white mb-4">
          MITRE ATT&CK
        </h2>

        {analysis.mitre_attack?.length ? (
          <pre className="text-sm text-slate-300 overflow-x-auto">
            {JSON.stringify(
              analysis.mitre_attack,
              null,
              2
            )}
          </pre>
        ) : (
          <p className="text-slate-400">
            No MITRE techniques detected.
          </p>
        )}

      </div>

    </div>
  );
}