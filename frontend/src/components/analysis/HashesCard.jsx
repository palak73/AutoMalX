export default function HashesCard({ analysis }) {

    return (

        <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">

            <h2 className="text-xl font-semibold text-white mb-5">

                File Hashes

            </h2>

            <div className="space-y-4 text-sm">

                <div>

                    <p className="text-slate-400">MD5</p>

                    <p className="text-white break-all">

                        {analysis.md5}

                    </p>

                </div>

                <div>

                    <p className="text-slate-400">SHA1</p>

                    <p className="text-white break-all">

                        {analysis.sha1}

                    </p>

                </div>

                <div>

                    <p className="text-slate-400">SHA256</p>

                    <p className="text-white break-all">

                        {analysis.sha256}

                    </p>

                </div>

            </div>

        </div>

    );

}