import { Link } from "react-router-dom";
import {
  FiMapPin,
  FiHome,
  FiCalendar,
  FiEye,
  FiCheckCircle,
} from "react-icons/fi";

const roomTypeLabels = {
  "single-room": "Single Room",
  "shared-room": "Shared Room",
  flat: "Flat",
  apartment: "Apartment",
  "hostel-room": "Hostel Room",
};

const RoomCard = ({ room }) => {
  const imageUrl =
    room.images?.[0] ||
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80";

  const availableDate = room.availableFrom
    ? new Date(room.availableFrom).toLocaleDateString()
    : "Available soon";

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img
          src={imageUrl}
          alt={room.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-emerald-700 shadow-sm">
          Approved
        </div>

        <div className="absolute right-4 top-4 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-white">
          Rs. {room.rent?.toLocaleString()}/mo
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="line-clamp-1 text-lg font-extrabold text-slate-950">
              {room.title}
            </h3>

            <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
              <FiMapPin className="text-emerald-600" />
              {room.area}, {room.city}
            </p>
          </div>

          <div className="rounded-2xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
            {roomTypeLabels[room.roomType] || room.roomType}
          </div>
        </div>

        <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">
          {room.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {room.facilities?.slice(0, 3).map((facility) => (
            <span
              key={facility}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
            >
              {facility}
            </span>
          ))}

          {room.facilities?.length > 3 && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              +{room.facilities.length - 3} more
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <FiHome className="text-emerald-600" />
            {room.preferredTenant || "anyone"}
          </div>

          <div className="flex items-center gap-1">
            <FiCalendar className="text-emerald-600" />
            {availableDate}
          </div>

          <div className="flex items-center gap-1">
            <FiEye className="text-emerald-600" />
            {room.views || 0} views
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 text-xs font-bold text-emerald-700">
            <FiCheckCircle />
            Verified listing
          </div>

          <Link
            to={`/rooms/${room._id}`}
            className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
};

export default RoomCard;
