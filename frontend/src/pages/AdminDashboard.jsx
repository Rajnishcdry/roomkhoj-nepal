import { useEffect, useMemo, useState } from "react";
import {
  FiCheckCircle,
  FiClock,
  FiEye,
  FiHome,
  FiRefreshCw,
  FiShield,
  FiXCircle,
} from "react-icons/fi";
import AdminUsers from "../components/AdminUsers";
import {
  adminGetAllRooms,
  adminGetRoomStats,
  adminUpdateRoomStatus,
} from "../services/roomService";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  rented: "bg-slate-100 text-slate-700",
};

const filterOptions = [
  { value: "all", label: "All Listings" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "rented", label: "Rented" },
];

const AdminDashboard = () => {
  const [rooms, setRooms] = useState([]);
  const [stats, setStats] = useState({
    totalRooms: 0,
    pendingRooms: 0,
    approvedRooms: 0,
    rejectedRooms: 0,
    rentedRooms: 0,
    availableRooms: 0,
  });

  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [error, setError] = useState("");

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsData, roomsData] = await Promise.all([
        adminGetRoomStats(),
        adminGetAllRooms(),
      ]);

      setStats(statsData.stats || {});
      setRooms(roomsData.rooms || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to fetch admin dashboard data.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const filteredRooms = useMemo(() => {
    if (statusFilter === "all") {
      return rooms;
    }

    return rooms.filter((room) => room.status === statusFilter);
  }, [rooms, statusFilter]);

  const handleStatusUpdate = async (roomId, status) => {
    try {
      setActionLoadingId(roomId);
      await adminUpdateRoomStatus(roomId, status);
      await fetchAdminData();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to update room status. Please try again.",
      );
    } finally {
      setActionLoadingId("");
    }
  };

  return (
    <section className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
              Admin Dashboard
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-slate-950 md:text-4xl">
              Review and manage room listings.
            </h1>

            <p className="mt-3 text-slate-600">
              Approve verified listings, reject unsuitable listings, or mark
              unavailable rooms as rented.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchAdminData}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-200"
          >
            <FiRefreshCw />
            Refresh
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          <StatCard label="Total" value={stats.totalRooms} icon={FiHome} />
          <StatCard label="Pending" value={stats.pendingRooms} icon={FiClock} />
          <StatCard
            label="Approved"
            value={stats.approvedRooms}
            icon={FiCheckCircle}
          />
          <StatCard
            label="Rejected"
            value={stats.rejectedRooms}
            icon={FiXCircle}
          />
          <StatCard label="Rented" value={stats.rentedRooms} icon={FiHome} />
          <StatCard
            label="Available"
            value={stats.availableRooms}
            icon={FiShield}
          />
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-950">
                Room Listings
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredRooms.length} listing(s) found
              </p>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-emerald-400 focus:bg-white"
            >
              {filterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {loading && (
            <div className="grid gap-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-36 animate-pulse rounded-3xl bg-slate-100"
                />
              ))}
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm font-semibold text-rose-700">
              {error}
            </div>
          )}

          {!loading && !error && filteredRooms.length === 0 && (
            <div className="rounded-3xl bg-slate-50 p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-white text-xl text-slate-500 shadow-sm">
                <FiHome />
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-slate-950">
                No listings found
              </h3>

              <p className="mt-2 text-slate-600">
                There are no room listings for the selected status.
              </p>
            </div>
          )}

          {!loading && !error && filteredRooms.length > 0 && (
            <div className="space-y-4">
              {filteredRooms.map((room) => (
                <AdminRoomRow
                  key={room._id}
                  room={room}
                  actionLoadingId={actionLoadingId}
                  onStatusUpdate={handleStatusUpdate}
                />
              ))}
            </div>
          )}
        </div>

        <AdminUsers />
      </div>
    </section>
  );
};

const StatCard = ({ label, value, icon: Icon }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
        <Icon />
      </div>

      <p className="mt-4 text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-extrabold text-slate-950">
        {value || 0}
      </p>
    </div>
  );
};

const AdminRoomRow = ({ room, actionLoadingId, onStatusUpdate }) => {
  const imageUrl =
    room.images?.[0] ||
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80";

  const isLoading = actionLoadingId === room._id;

  return (
    <div className="rounded-3xl border border-slate-200 p-4">
      <div className="flex flex-col gap-5 lg:flex-row">
        <img
          src={imageUrl}
          alt={room.title}
          className="h-36 w-full rounded-2xl object-cover lg:w-52"
        />

        <div className="flex-1">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-slate-950">
                {room.title}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {room.area}, {room.city} • Rs. {room.rent?.toLocaleString()}
                /month
              </p>

              <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                {room.description}
              </p>
            </div>

            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold capitalize ${
                statusStyles[room.status] || "bg-slate-100 text-slate-700"
              }`}
            >
              {room.status}
            </span>
          </div>

          <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-3">
              <p className="text-xs font-bold uppercase text-slate-400">
                Landlord
              </p>
              <p className="mt-1 font-semibold text-slate-700">
                {room.landlord?.fullName || "Unknown"}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3">
              <p className="text-xs font-bold uppercase text-slate-400">
                Phone
              </p>
              <p className="mt-1 font-semibold text-slate-700">
                {room.contactPhone}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3">
              <p className="text-xs font-bold uppercase text-slate-400">
                Views
              </p>
              <p className="mt-1 flex items-center gap-2 font-semibold text-slate-700">
                <FiEye className="text-emerald-600" />
                {room.views || 0}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {room.status !== "approved" && (
              <button
                type="button"
                disabled={isLoading}
                onClick={() => onStatusUpdate(room._id, "approved")}
                className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                Approve
              </button>
            )}

            {room.status !== "rejected" && (
              <button
                type="button"
                disabled={isLoading}
                onClick={() => onStatusUpdate(room._id, "rejected")}
                className="rounded-full bg-rose-50 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 disabled:opacity-60"
              >
                Reject
              </button>
            )}

            {room.status !== "rented" && (
              <button
                type="button"
                disabled={isLoading}
                onClick={() => onStatusUpdate(room._id, "rented")}
                className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 disabled:opacity-60"
              >
                Mark Rented
              </button>
            )}

            {isLoading && (
              <span className="rounded-full bg-slate-50 px-4 py-2 text-xs font-bold text-slate-500">
                Updating...
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
