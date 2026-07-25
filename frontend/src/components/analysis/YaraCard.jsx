export default function YaraCard({ analysis }) {

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

      <h2 className="text-xl font-semibold text-white mb-5">
        YARA Matches
      </h2>

      {analysis.yara_matches?.length ? (

        analysis.yara_matches.map((rule, index) => (

          <div
            key={index}
            className="bg-red-900/20 border border-red-500 rounded p-3 mb-3"
          >

            <p className="text-red-400 font-semibold">
              {rule}
            </p>

          </div>

        ))

      ) : (

        <p className="text-slate-400">
          No YARA Rule Matched
        </p>

      )}

    </div>

  );

}