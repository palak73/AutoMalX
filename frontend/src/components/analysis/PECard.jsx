export default function PECard({ analysis }) {

    return (

        <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">

            <h2 className="text-xl font-semibold text-white mb-5">

                PE Information

            </h2>

            <div className="space-y-3">

                <p className="text-white">

                    Architecture : {analysis.architecture}

                </p>

                <p className="text-white">

                    Compile Time : {analysis.compile_time}

                </p>

                <p className="text-white">

                    Entry Point : {analysis.entry_point}

                </p>

                <p className="text-white">

                    Image Base : {analysis.image_base}

                </p>

                <p className="text-white">

                    Sections : {analysis.number_of_sections}

                </p>

            </div>

        </div>

    );

}