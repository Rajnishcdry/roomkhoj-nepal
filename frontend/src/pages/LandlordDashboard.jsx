import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiClock,
  FiEye,
  FiHome,
  FiPlus,
  FiXCircle,
} from "react-icons/fi";
import { getMyRooms } from "../services/roomService";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  rented: "bg-slate-100 text-slate-700",
};

const statusIcons = {
  pending: FiClock,
  approved: FiCheckCircle,
  rejected: FiXCircle,
  rented: FiHome,
};

const LandlordDashboard = () => {
  const [rooms, setRooms] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    rented: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMyRooms = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyRooms();
      const roomList = data.rooms || [];

      setRooms(roomList);

      setStats({
        total: roomList.length,
        pending: roomList.filter((room) => room.status === "pending").length,
        approved: roomList.filter((room) => room.status === "approved").length,
        rejected: roomList.filter((room) => room.status === "rejected").length,
        rented: roomList.filter((room) => room.status === "rented").length,
      });
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to fetch your room listings.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyRooms();
  }, []);

  return (
    <section className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
              Landlord Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-950 md:text-4xl">
              Manage your room and flat listings.
            </h1>
            <p className="mt-3 text-slate-600">
              Add new listings and track admin approval status.
            </p>
          </div>

          <Link
            to="/landlord/add-room"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700"
          >
            <FiPlus />
            Add New Room
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="grid gap-4 md:grid-cols-5">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Pending" value={stats.pending} />
          <StatCard label="Approved" value={stats.approved} />
          <StatCard label="Rejected" value={stats.rejected} />
          <StatCard label="Rented" value={stats.rented} />
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-950">
                My Listings
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your submitted listings and approval status.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchMyRooms}
              className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200"
            >
              Refresh
            </button>
          </div>

          {loading && (
            <div className="grid gap-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-28 animate-pulse rounded-2xl bg-slate-100"
                />
              ))}
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700">
              {error}
            </div>
          )}

          {!loading && !error && rooms.length === 0 && (
            <div className="rounded-3xl bg-slate-50 p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-white text-xl text-emerald-700 shadow-sm">
                <FiHome />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-slate-950">
                No listings yet
              </h3>
              <p className="mt-2 text-slate-600">
                Add your first room or flat listing for admin review.
              </p>
              <Link
                to="/landlord/add-room"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <FiPlus />
                Add Room
              </Link>
            </div>
          )}

          {!loading && !error && rooms.length > 0 && (
            <div className="space-y-4">
              {rooms.map((room) => (
                <ListingRow key={room._id} room={room} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ label, value }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-extrabold text-slate-950">{value}</p>
    </div>
  );
};

const ListingRow = ({ room }) => {
  const StatusIcon = statusIcons[room.status] || FiClock;
  const imageUrl =
    room.images?.[0] ||
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=500&q=80";

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 p-4 md:flex-row md:items-center">
      <img
        src={imageUrl}
        alt={room.title}
        className="h-28 w-full rounded-2xl object-cover md:w-40"
      />

      <div className="flex-1">
        <h3 className="font-extrabold text-slate-950">{room.title}</h3>
        <p className="mt-1 text-sm text-slate-500">
          {room.area}, {room.city} • Rs. {room.rent?.toLocaleString()}/month
        </p>
        <p className="mt-2 line-clamp-1 text-sm text-slate-600">
          {room.description}
        </p>
      </div>

      <div className="flex flex-col gap-3 md:items-end">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold capitalize ${
            statusStyles[room.status] || "bg-slate-100 text-slate-700"
          }`}
        >
          <StatusIcon />
          {room.status}
        </span>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <FiEye className="text-emerald-600" />
          {room.views || 0} views
        </div>
      </div>
    </div>
  );
};

export default LandlordDashboard;
