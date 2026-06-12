import { useEffect, useState } from "react";
import { FiHeart, FiRefreshCw } from "react-icons/fi";
import RoomCard from "./RoomCard";
import { getSavedRooms } from "../services/roomService";

const SavedRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSavedRooms = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getSavedRooms();
      setRooms(data.rooms || []);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to fetch saved rooms.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedRooms();
  }, []);

  return (
    <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-950">
            <FiHeart className="text-rose-500" />
            Saved Rooms
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Rooms and flats you saved for later.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchSavedRooms}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200"
        >
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      {loading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-[430px] animate-pulse rounded-3xl bg-slate-100"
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
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-white text-xl text-rose-500 shadow-sm">
            <FiHeart />
          </div>

          <h3 className="mt-5 text-xl font-extrabold text-slate-950">
            No saved rooms yet
          </h3>

          <p className="mt-2 text-slate-600">
            Open any room details page and click Save Room.
          </p>
        </div>
      )}

      {!loading && !error && rooms.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room._id} room={room} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedRooms;
