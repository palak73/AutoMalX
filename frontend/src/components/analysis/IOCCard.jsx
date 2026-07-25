export default function IOCCard({ analysis }) {

  const ioc = analysis.ioc_results || {};

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

      <h2 className="text-xl font-semibold text-white mb-5">
        IOC Extraction
      </h2>

      {Object.keys(ioc).length ? (

        Object.entries(ioc).map(([key, value]) => (

          <div
            key={key}
            className="mb-5"
          >

            <h3 className="text-cyan-400 capitalize mb-2">
              {key}
            </h3>

            {Array.isArray(value) && value.length ? (

              value.map((item, index) => (

                <div
                  key={index}
                  className="bg-slate-800 rounded p-2 text-sm text-white mb-2 break-all"
                >
                  {item}
                </div>

              ))

            ) : (

              <p className="text-slate-500">
                None
              </p>

            )}

          </div>

        ))

      ) : (

        <p className="text-slate-400">
          No IOC Found
        </p>

      )}

    </div>

  );

}