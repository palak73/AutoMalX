import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, User, Mail, Lock } from "lucide-react";
import { registerUser } from "../services/authService";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setError("");

    try {

      await registerUser(form);

      navigate("/login");

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data?.detail ||
        "Registration failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="absolute top-6 left-6">

        <Link
          to="/"
          className="flex items-center gap-2 text-cyan-400 text-2xl font-bold"
        >

          <ShieldCheck size={30}/>

          AutoMalX

        </Link>

      </div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8">

        <h1 className="text-3xl text-center font-bold text-white">

          Create Account

        </h1>

        <p className="text-center text-slate-400 mt-2 mb-8">

          Join AutoMalX

        </p>

        {error && (

          <div className="mb-4 bg-red-600/20 border border-red-500 p-3 rounded text-red-400">

            {error}

          </div>

        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="text-slate-300">

              Full Name

            </label>

            <div className="mt-2 flex items-center border border-slate-700 rounded-lg px-3">

              <User
                size={18}
                className="text-slate-500"
              />

              <input
                required
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
                className="bg-transparent w-full p-3 outline-none text-white"
              />

            </div>

          </div>

          <div>

            <label className="text-slate-300">

              Email

            </label>

            <div className="mt-2 flex items-center border border-slate-700 rounded-lg px-3">

              <Mail
                size={18}
                className="text-slate-500"
              />

              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="bg-transparent w-full p-3 outline-none text-white"
              />

            </div>

          </div>

          <div>

            <label className="text-slate-300">

              Password

            </label>

            <div className="mt-2 flex items-center border border-slate-700 rounded-lg px-3">

              <Lock
                size={18}
                className="text-slate-500"
              />

              <input
                required
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="bg-transparent w-full p-3 outline-none text-white"
              />

            </div>

          </div>

          <button
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 rounded-lg"
          >

            {loading ? "Registering..." : "Register"}

          </button>

        </form>

        <p className="text-center text-slate-400 mt-6">

          Already have an account?

          <Link
            to="/login"
            className="text-cyan-400 ml-2"
          >

            Login

          </Link>

        </p>

      </div>

    </div>

  );

}