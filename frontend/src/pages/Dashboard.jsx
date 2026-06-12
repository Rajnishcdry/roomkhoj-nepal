import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
          Dashboard
        </p>

        <h1 className="mt-3 text-3xl font-extrabold text-slate-950">
          Welcome, {user?.fullName}
        </h1>

        <p className="mt-3 text-slate-600">
          Your current role is{" "}
          <span className="font-bold text-slate-900">{user?.role}</span>.
        </p>

        <div className="mt-8 rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">
          Role-based dashboards for students, landlords, and admins will be
          added in upcoming steps.
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
