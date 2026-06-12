import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiLock, FiMail } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { getDashboardPath } from "../utils/getDashboardPath";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((previousData) => ({
      ...previousData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);
      const data = await login(formData);
      navigate(getDashboardPath(data.user));
    } catch (error) {
      setError(error.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid min-h-[80vh] bg-slate-50 md:grid-cols-2">
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
              Login
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-slate-950">
              Welcome back
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              Login to continue searching or managing room listings.
            </p>

            {error && (
              <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Email
                </label>
                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-emerald-400 focus-within:bg-white">
                  <FiMail className="text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>
                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-emerald-400 focus-within:bg-white">
                  <FiLock className="text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Logging in..." : "Login"}
                {!loading && <FiArrowRight />}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Do not have an account?{" "}
              <Link to="/register" className="font-bold text-emerald-600">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="hidden bg-gradient-to-br from-slate-950 to-emerald-900 p-10 text-white md:flex md:flex-col md:justify-between">
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg font-bold text-emerald-700">
              R
            </div>
            <div>
              <h2 className="text-xl font-bold">RoomKhoj Nepal</h2>
              <p className="text-sm text-emerald-50">Tenant Rentals</p>
            </div>
          </Link>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-100">
            Continue your search
          </p>
          <h1 className="mt-4 max-w-md text-4xl font-extrabold leading-tight">
            Access verified rooms, inquiries, and dashboard features.
          </h1>
          <p className="mt-5 max-w-md leading-7 text-emerald-50">
            Tenants can search and save rooms, while landlords can manage
            listings and communicate with interested tenants.
          </p>
        </div>

        <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
          <p className="text-sm text-emerald-50">
            Built as a real-world MERN portfolio project focusing on role-based
            authentication, protected routes, API integration, and modern UI.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
