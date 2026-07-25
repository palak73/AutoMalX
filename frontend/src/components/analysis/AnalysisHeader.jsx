export default function AnalysisHeader({ analysis }) {

    return (

        <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">

            <h1 className="text-3xl font-bold text-white">

                {analysis.original_filename}

            </h1>

            <div className="flex gap-4 mt-5">

                <span className="bg-green-600 px-4 py-2 rounded">

                    {analysis.status}

                </span>

                <span className="bg-cyan-600 px-4 py-2 rounded">

                    {analysis.risk_level}

                </span>

                <span className="bg-purple-600 px-4 py-2 rounded">

                    Threat Score : {analysis.threat_score}

                </span>

            </div>

        </div>

    );

}