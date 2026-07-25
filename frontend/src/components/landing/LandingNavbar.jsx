import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export default function LandingNavbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">

      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-8">

        <Link
          to="/"
          className="flex items-center gap-3 text-cyan-400 text-3xl font-bold"
        >
          <ShieldCheck size={32} />
          AutoMalX
        </Link>

        <nav className="flex items-center gap-8">

          <a href="#features" className="text-slate-300 hover:text-cyan-400">
            Features
          </a>

          <a href="#about" className="text-slate-300 hover:text-cyan-400">
            About
          </a>

          <Link
            to="/login"
            className="text-slate-300 hover:text-cyan-400"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2 rounded-lg font-semibold"
          >
            Register
          </Link>

        </nav>

      </div>

    </header>
  );
}