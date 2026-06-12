import { useEffect, useMemo, useState } from "react";
import { FiFilter, FiRefreshCw, FiSearch, FiSliders } from "react-icons/fi";
import RoomCard from "../components/RoomCard";
import { getApprovedRooms } from "../services/roomService";

const roomTypes = [
  { value: "", label: "All Types" },
  { value: "single-room", label: "Single Room" },
  { value: "shared-room", label: "Shared Room" },
  { value: "flat", label: "Flat" },
  { value: "apartment", label: "Apartment" },
  { value: "hostel-room", label: "Hostel Room" },
];

const rentRanges = [
  { value: "", label: "Any Rent" },
  { value: "0-10000", label: "Below Rs. 10,000" },
  { value: "10000-15000", label: "Rs. 10,000 - 15,000" },
  { value: "15000-25000", label: "Rs. 15,000 - 25,000" },
  { value: "25000-999999", label: "Above Rs. 25,000" },
];

const facilityOptions = [
  "WiFi",
  "Water",
  "Parking",
  "Kitchen",
  "Attached Bathroom",
  "Balcony",
  "Furnished",
];

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    area: "",
    roomType: "",
    rentRange: "",
    facility: "",
  });

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getApprovedRooms();
      setRooms(data.rooms || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to fetch rooms. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const availableAreas = useMemo(() => {
    const areas = rooms.map((room) => room.area).filter(Boolean);
    return [...new Set(areas)];
  }, [rooms]);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const searchText = filters.search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        room.title?.toLowerCase().includes(searchText) ||
        room.area?.toLowerCase().includes(searchText) ||
        room.address?.toLowerCase().includes(searchText) ||
        room.description?.toLowerCase().includes(searchText);

      const matchesArea = !filters.area || room.area === filters.area;

      const matchesRoomType =
        !filters.roomType || room.roomType === filters.roomType;

      let matchesRent = true;

      if (filters.rentRange) {
        const [min, max] = filters.rentRange.split("-").map(Number);
        matchesRent = room.rent >= min && room.rent <= max;
      }

      const matchesFacility =
        !filters.facility || room.facilities?.includes(filters.facility);

      return (
        matchesSearch &&
        matchesArea &&
        matchesRoomType &&
        matchesRent &&
        matchesFacility
      );
    });
  }, [rooms, filters]);

  const handleChange = (e) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [e.target.name]: e.target.value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      area: "",
      roomType: "",
      rentRange: "",
      facility: "",
    });
  };

  return (
    <section className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
              Room Listings
            </p>

            <h1 className="mt-3 text-4xl font-extrabold text-slate-950 md:text-5xl">
              Find rooms and flats that match your needs.
            </h1>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Browse approved listings from landlords and filter by area, rent,
              room type, and facilities.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <FiSliders />
              </div>
              <div>
                <h2 className="font-bold text-slate-950">Search & Filters</h2>
                <p className="text-sm text-slate-500">
                  {filteredRooms.length} listing(s) found
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200"
            >
              <FiRefreshCw />
              Reset
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-5">
            <div className="md:col-span-2">
              <label className="text-sm font-semibold text-slate-700">
                Search
              </label>
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-emerald-400 focus-within:bg-white">
                <FiSearch className="text-slate-400" />
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleChange}
                  placeholder="Search by area, title, address..."
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Area
              </label>
              <select
                name="area"
                value={filters.area}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
              >
                <option value="">All Areas</option>
                {availableAreas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Type
              </label>
              <select
                name="roomType"
                value={filters.roomType}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
              >
                {roomTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Rent
              </label>
              <select
                name="rentRange"
                value={filters.rentRange}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
              >
                {rentRanges.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-5">
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Facility
              </label>
              <select
                name="facility"
                value={filters.facility}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
              >
                <option value="">Any Facility</option>
                {facilityOptions.map((facility) => (
                  <option key={facility} value={facility}>
                    {facility}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading && (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[430px] animate-pulse rounded-3xl bg-white shadow-sm"
              />
            ))}
          </div>
        )}

        {error && (
          <div className="mt-8 rounded-3xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
            <p className="font-bold">Something went wrong</p>
            <p className="mt-1 text-sm">{error}</p>
            <button
              type="button"
              onClick={fetchRooms}
              className="mt-4 rounded-full bg-rose-600 px-5 py-2 text-sm font-bold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredRooms.length === 0 && (
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-xl text-slate-500">
              <FiFilter />
            </div>

            <h2 className="mt-5 text-xl font-extrabold text-slate-950">
              No rooms found
            </h2>

            <p className="mt-2 text-slate-600">
              Try changing your search or filter options.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              Clear Filters
            </button>
          </div>
        )}

        {!loading && !error && filteredRooms.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Rooms;
