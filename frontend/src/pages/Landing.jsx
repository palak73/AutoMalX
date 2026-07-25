import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Upload,
  FileSearch,
  Bug,
  FileText,
  BarChart3,
  ArrowRight,
} from "lucide-react";

import LandingNavbar from "../components/landing/LandingNavbar";

const features = [
  {
    icon: <Upload size={32} />,
    title: "Malware Upload",
    desc: "Upload Windows executable files securely for automated static analysis.",
  },
  {
    icon: <FileSearch size={32} />,
    title: "PE Analysis",
    desc: "Extract PE headers, imports, sections, entropy and executable metadata.",
  },
  {
    icon: <Bug size={32} />,
    title: "IOC Extraction",
    desc: "Automatically discover IPs, Domains, URLs, Emails and File Hashes.",
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Threat Intelligence",
    desc: "VirusTotal integration and YARA based malware detection.",
  },
  {
    icon: <BarChart3 size={32} />,
    title: "Threat Dashboard",
    desc: "Visualize malware statistics, threat score and risk level.",
  },
  {
    icon: <FileText size={32} />,
    title: "PDF Reports",
    desc: "Generate downloadable malware analysis reports.",
  },
];

export default function Landing() {
  return (
    <div className="bg-slate-950 min-h-screen text-white">

      <LandingNavbar />

      {/* HERO */}
      <section className="pt-36 pb-28">

        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}

          <div>

            <span className="inline-block bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Malware Analysis Platform
            </span>

            <h1 className="text-6xl font-extrabold leading-tight">

              Analyze Malware

              <span className="text-cyan-400">

                {" "}Without Executing It

              </span>

            </h1>

            <p className="mt-8 text-slate-400 text-lg leading-8">

              AutoMalX automatically performs PE analysis,
              IOC Extraction,
              YARA scanning,
              Threat Intelligence lookup,
              Risk Scoring,
              and Professional PDF Report Generation.

            </p>

            <div className="flex gap-5 mt-10">

              <Link
                to="/login"
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-lg font-semibold flex items-center gap-2"
              >
                Get Started
                <ArrowRight size={18} />
              </Link>

              <a
                href="#features"
                className="border border-slate-700 px-8 py-4 rounded-lg hover:border-cyan-500"
              >
                Learn More
              </a>

            </div>

          </div>

          {/* Right */}

          <div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

              <div className="font-mono space-y-3">

                <p className="text-green-400">
                  ✔ SHA256 Generated
                </p>

                <p className="text-green-400">
                  ✔ PE Header Parsed
                </p>

                <p className="text-green-400">
                  ✔ Imports Extracted
                </p>

                <p className="text-green-400">
                  ✔ Sections Analyzed
                </p>

                <p className="text-green-400">
                  ✔ IOC Extraction Complete
                </p>

                <p className="text-green-400">
                  ✔ VirusTotal Lookup
                </p>

                <p className="text-green-400">
                  ✔ YARA Scan Complete
                </p>

                <p className="text-red-400 font-bold mt-6">
                  Threat Score : 84 / 100
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section
        id="features"
        className="max-w-7xl mx-auto px-8 py-24"
      >

        <h2 className="text-4xl font-bold text-center mb-16">

          Platform Features

        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (

            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-xl p-8 hover:border-cyan-500 transition"
            >

              <div className="text-cyan-400 mb-6">

                {feature.icon}

              </div>

              <h3 className="text-2xl font-semibold mb-4">

                {feature.title}

              </h3>

              <p className="text-slate-400 leading-7">

                {feature.desc}

              </p>

            </div>

          ))}

        </div>

      </section>

      {/* WHY AUTOMALX */}

      <section
        id="about"
        className="bg-slate-900 py-24"
      >

        <div className="max-w-5xl mx-auto px-8 text-center">

          <h2 className="text-4xl font-bold mb-8">

            Why AutoMalX?

          </h2>

          <p className="text-slate-400 leading-9 text-lg">

            AutoMalX is an automated malware analysis platform designed
            for cybersecurity students, malware researchers and SOC teams.
            The platform performs static analysis of Windows executables,
            extracts Indicators of Compromise (IOCs), integrates VirusTotal
            threat intelligence, executes YARA rules, calculates malware
            threat scores and generates professional PDF reports through an
            easy-to-use dashboard.

          </p>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">

        © 2026 AutoMalX • Intelligent Malware Analysis Platform

      </footer>

    </div>
  );
}