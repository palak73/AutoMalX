export default function MitreCard({ analysis }) {

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

      <h2 className="text-xl font-semibold text-white mb-5">
        MITRE ATT&CK Mapping
      </h2>

      {analysis.mitre_attack?.length ? (

        <div className="flex flex-wrap gap-3">

          {analysis.mitre_attack.map((technique, index) => (

            <span
              key={index}
              className="bg-cyan-900 text-cyan-300 px-4 py-2 rounded-lg"
            >
              {technique}
            </span>

          ))}

        </div>

      ) : (

        <p className="text-slate-400">
          No MITRE Techniques Detected
        </p>

      )}

    </div>

  );

}