export default function SectionsCard({ analysis }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

      <h2 className="text-xl font-semibold text-white mb-5">
        PE Sections
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-700">

              <th className="text-left p-3 text-slate-300">Name</th>
              <th className="text-left p-3 text-slate-300">Virtual Size</th>
              <th className="text-left p-3 text-slate-300">Raw Size</th>
              <th className="text-left p-3 text-slate-300">Entropy</th>

            </tr>

          </thead>

          <tbody>

            {analysis.sections?.length ? (

              analysis.sections.map((section, index) => (

                <tr
                  key={index}
                  className="border-b border-slate-800"
                >

                  <td className="p-3 text-white">
                    {section.name}
                  </td>

                  <td className="p-3 text-slate-300">
                    {section.virtual_size}
                  </td>

                  <td className="p-3 text-slate-300">
                    {section.raw_size}
                  </td>

                  <td className="p-3 text-cyan-400">
                    {section.entropy}
                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="4"
                  className="text-center text-slate-400 p-5"
                >
                  No Sections Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}