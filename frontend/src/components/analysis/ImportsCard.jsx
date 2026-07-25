export default function ImportsCard({ analysis }) {

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

      <h2 className="text-xl font-semibold text-white mb-5">
        Imported DLLs
      </h2>

      <div className="space-y-5">

        {analysis.imports?.length ? (

          analysis.imports.map((dll, index) => (

            <div
              key={index}
              className="border border-slate-800 rounded-lg p-4"
            >

              <h3 className="text-cyan-400 font-semibold mb-3">
                {dll.dll}
              </h3>

              <div className="flex flex-wrap gap-2">

                {dll.functions?.map((func, i) => (

                  <span
                    key={i}
                    className="bg-slate-800 px-3 py-1 rounded text-sm text-white"
                  >
                    {func}
                  </span>

                ))}

              </div>

            </div>

          ))

        ) : (

          <p className="text-slate-400">
            No Imports Found
          </p>

        )}

      </div>

    </div>

  );

}