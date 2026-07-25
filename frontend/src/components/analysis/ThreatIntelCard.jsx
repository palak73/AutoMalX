export default function ThreatIntelCard({ analysis }) {

  const intel = analysis.threat_intelligence || {};

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

      <h2 className="text-xl font-semibold text-white mb-5">
        Threat Intelligence
      </h2>

      <div className="space-y-3">

        {Object.keys(intel).length ? (

          Object.entries(intel).map(([key, value]) => (

            <div
              key={key}
              className="flex justify-between border-b border-slate-800 pb-2"
            >

              <span className="text-slate-400 capitalize">
                {key}
              </span>

              <span className="text-white">
                {String(value)}
              </span>

            </div>

          ))

        ) : (

          <p className="text-slate-400">
            No Threat Intelligence Available
          </p>

        )}

      </div>

    </div>

  );

}