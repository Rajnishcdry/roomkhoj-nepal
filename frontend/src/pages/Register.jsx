import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getDashboardPath } from "../utils/getDashboardPath";
import {
  FiArrowRight,
  FiHome,
  FiLock,
  FiMail,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    role: "tenant",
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

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);
      const data = await register(formData);
      navigate(getDashboardPath(data.user));
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid min-h-[80vh] bg-slate-50 md:grid-cols-2">
      <div className="hidden bg-gradient-to-br from-emerald-600 to-cyan-700 p-10 text-white md:flex md:flex-col md:justify-between">
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg font-bold text-emerald-700">
              R
            </div>
            <div>
              <h2 className="text-xl font-bold">RoomKhoj Nepal</h2>
              <p className="text-sm text-emerald-50">tenant Rentals</p>
            </div>
          </Link>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-100">
            Join the platform
          </p>
          <h1 className="mt-4 max-w-md text-4xl font-extrabold leading-tight">
            Find rooms or list your vacant property with confidence.
          </h1>
          <p className="mt-5 max-w-md leading-7 text-emerald-50">
            Register as a tenant to search rooms or as a landlord to publish
            verified listings for tenants in Kathmandu.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
            Verified listings
          </div>
          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
            Smart filters
          </div>
          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
            Direct contact
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 md:hidden">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-bold text-white">
                R
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  RoomKhoj Nepal
                </h2>
                <p className="text-xs text-slate-500">tenant Rentals</p>
              </div>
            </Link>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
              Create Account
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-slate-950">
              Start with RoomKhoj
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              Create your account as a tenant or landlord.
            </p>

            {error && (
              <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-emerald-400 focus-within:bg-white">
                  <FiUser className="text-slate-400" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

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
                  Phone
                </label>
                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-emerald-400 focus-within:bg-white">
                  <FiPhone className="text-slate-400" />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9800000000"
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
                    placeholder="Minimum 6 characters"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Register As
                </label>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <label
                    className={`cursor-pointer rounded-2xl border p-4 text-sm font-semibold ${
                      formData.role === "tenant"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="tenant"
                      checked={formData.role === "tenant"}
                      onChange={handleChange}
                      className="hidden"
                    />
                    Tenant
                  </label>

                  <label
                    className={`cursor-pointer rounded-2xl border p-4 text-sm font-semibold ${
                      formData.role === "landlord"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="landlord"
                      checked={formData.role === "landlord"}
                      onChange={handleChange}
                      className="hidden"
                    />
                    Landlord
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Creating account..." : "Create Account"}
                {!loading && <FiArrowRight />}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link to="/login" className="font-bold text-emerald-600">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
