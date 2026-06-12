import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiClock,
  FiEdit2,
  FiEye,
  FiHome,
  FiTrash2,
  FiPlusCircle,
  FiRefreshCw,
  FiXCircle,
} from "react-icons/fi";
import { deleteMyRoom, getMyRooms } from "../services/roomService";
import LandlordInquiries from "../components/LandlordInquiries";
import LandlordVisitRequests from "../components/LandlordVisitRequests";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  rented: "bg-slate-100 text-slate-700",
};

const LandlordDashboard = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMyRooms = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyRooms();
      setRooms(data.rooms || []);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to fetch your rooms.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyRooms();
  }, []);

  const handleDeleteRoom = async (roomId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this listing? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      await deleteMyRoom(roomId);
      await fetchMyRooms();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete listing.");
    }
  };

  const totalRooms = rooms.length;
  const pendingRooms = rooms.filter((room) => room.status === "pending").length;
  const approvedRooms = rooms.filter(
    (room) => room.status === "approved",
  ).length;
  const rejectedRooms = rooms.filter(
    (room) => room.status === "rejected",
  ).length;
  const rentedRooms = rooms.filter((room) => room.status === "rented").length;

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
              Landlord Dashboard
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-slate-950 md:text-4xl">
              Manage your room and flat listings.
            </h1>

            <p className="mt-3 max-w-2xl text-slate-600">
              Add new rooms, track approval status, monitor views, and manage
              inquiries from tenants.
            </p>
          </div>

          <Link
            to="/landlord/add-room"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
          >
            <FiPlusCircle />
            Add New Room
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard
            icon={FiHome}
            title="Total Rooms"
            value={totalRooms}
            className="bg-white"
          />

          <StatCard
            icon={FiClock}
            title="Pending"
            value={pendingRooms}
            className="bg-amber-50"
          />

          <StatCard
            icon={FiCheckCircle}
            title="Approved"
            value={approvedRooms}
            className="bg-emerald-50"
          />

          <StatCard
            icon={FiXCircle}
            title="Rejected"
            value={rejectedRooms}
            className="bg-rose-50"
          />

          <StatCard
            icon={FiHome}
            title="Rented"
            value={rentedRooms}
            className="bg-slate-100"
          />
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-950">
                My Listings
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Rooms and flats you have added to RoomKhoj Nepal.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchMyRooms}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200"
            >
              <FiRefreshCw />
              Refresh
            </button>
          </div>

          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-28 animate-pulse rounded-3xl bg-slate-100"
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
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-white text-xl text-emerald-600 shadow-sm">
                <FiHome />
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-slate-950">
                No rooms added yet
              </h3>

              <p className="mt-2 text-slate-600">
                Add your first room or flat listing and wait for admin approval.
              </p>

              <Link
                to="/landlord/add-room"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <FiPlusCircle />
                Add Room
              </Link>
            </div>
          )}

          {!loading && !error && rooms.length > 0 && (
            <div className="space-y-4">
              {rooms.map((room) => {
                const imageUrl =
                  room.images?.[0] ||
                  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80";

                return (
                  <div
                    key={room._id}
                    className="grid gap-4 rounded-3xl border border-slate-200 p-4 md:grid-cols-[160px_1fr_auto]"
                  >
                    <img
                      src={imageUrl}
                      alt={room.title}
                      className="h-32 w-full rounded-2xl object-cover md:h-full"
                    />

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-extrabold text-slate-950">
                          {room.title}
                        </h3>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                            statusStyles[room.status] ||
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {room.status}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-slate-500">
                        {room.area}, {room.city} • Rs.{" "}
                        {room.rent?.toLocaleString()}/month
                      </p>

                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                        {room.description}
                      </p>

                      <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-500">
                        <FiEye />
                        {room.views || 0} views
                      </div>
                    </div>

                    <div className="flex flex-wrap items-start justify-end gap-2">
                      {room.status === "approved" && (
                        <Link
                          to={`/rooms/${room._id}`}
                          className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700 hover:bg-emerald-100"
                        >
                          View
                        </Link>
                      )}

                      <Link
                        to={`/landlord/edit-room/${room._id}`}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-100"
                      >
                        <FiEdit2 />
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDeleteRoom(room._id)}
                        className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rose-600 hover:bg-rose-100"
                      >
                        <FiTrash2 />
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <LandlordInquiries />
        <LandlordVisitRequests />
      </div>
    </section>
  );
};

const StatCard = ({ icon: Icon, title, value, className }) => {
  return (
    <div
      className={`rounded-3xl border border-slate-200 p-5 shadow-sm ${className}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg text-emerald-700 shadow-sm">
        <Icon />
      </div>

      <p className="mt-4 text-sm font-semibold text-slate-500">{title}</p>

      <p className="mt-1 text-3xl font-extrabold text-slate-950">{value}</p>
    </div>
  );
};

export default LandlordDashboard;
