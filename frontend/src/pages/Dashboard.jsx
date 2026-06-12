import { Link } from "react-router-dom";
import { FiHome, FiPlus, FiSearch, FiShield } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import SavedRooms from "../components/SavedRooms";
import TenantInquiries from "../components/TenantInquiries";
import TenantVisitRequests from "../components/TenantVisitRequests";

const Dashboard = () => {
  const { user } = useAuth();

  if (user?.role === "landlord") {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
            Landlord Account
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-slate-950">
            Welcome, {user?.fullName}
          </h1>

          <p className="mt-3 text-slate-600">
            Manage your room and flat listings from your landlord dashboard.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/landlord/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <FiHome />
              Open Landlord Dashboard
            </Link>

            <Link
              to="/landlord/add-room"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
            >
              <FiPlus />
              Add New Room
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (user?.role === "admin") {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
            Admin Account
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-slate-950">
            Welcome, {user?.fullName}
          </h1>

          <p className="mt-3 text-slate-600">
            Review, approve, reject, and manage room listings from your admin
            dashboard.
          </p>

          <div className="mt-8">
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <FiShield />
              Open Admin Dashboard
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
          Tenant Dashboard
        </p>

        <h1 className="mt-3 text-3xl font-extrabold text-slate-950">
          Welcome, {user?.fullName}
        </h1>

        <p className="mt-3 text-slate-600">
          Search verified rooms and flats based on your preferred area, rent,
          and facilities.
        </p>

        <div className="mt-8">
          <Link
            to="/rooms"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
          >
            <FiSearch />
            Browse Rooms
          </Link>
        </div>
      </div>
      <SavedRooms />
      <TenantInquiries />
      <TenantVisitRequests />
    </section>
  );
};

export default Dashboard;
