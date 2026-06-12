import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCalendar,
  FiCheckCircle,
  FiEye,
  FiHeart,
  FiHome,
  FiMapPin,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import {
  getRoomById,
  getSavedRooms,
  removeSavedRoom,
  saveRoom,
} from "../services/roomService";
import { createInquiry } from "../services/inquiryService";
import { createVisitRequest } from "../services/visitRequestService";

const roomTypeLabels = {
  "single-room": "Single Room",
  "shared-room": "Shared Room",
  flat: "Flat",
  apartment: "Apartment",
  "hostel-room": "Hostel Room",
};

const preferredTenantLabels = {
  anyone: "Anyone",
  student: "Student",
  family: "Family",
  "working-professional": "Working Professional",
  "female-only": "Female Only",
  "male-only": "Male Only",
};

const RoomDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState("");

  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState("");
  const [inquiryError, setInquiryError] = useState("");

  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("");
  const [visitPhone, setVisitPhone] = useState("");
  const [visitMessage, setVisitMessage] = useState("");
  const [visitLoading, setVisitLoading] = useState(false);
  const [visitSuccess, setVisitSuccess] = useState("");
  const [visitError, setVisitError] = useState("");

  const fetchRoom = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getRoomById(id);
      setRoom(data.room);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to fetch room details. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const checkSavedStatus = async () => {
    try {
      if (!isAuthenticated || user?.role !== "tenant") {
        setIsSaved(false);
        return;
      }

      const data = await getSavedRooms();

      const alreadySaved = data.rooms?.some(
        (savedRoom) => savedRoom._id === id,
      );

      setIsSaved(Boolean(alreadySaved));
    } catch (error) {
      console.log("Saved status check failed:", error);
    }
  };

  useEffect(() => {
    fetchRoom();
  }, [id]);

  useEffect(() => {
    checkSavedStatus();
  }, [id, isAuthenticated, user?.role]);

  const handleSaveToggle = async () => {
    try {
      if (!isAuthenticated) {
        alert("Please login as a tenant to save rooms.");
        return;
      }

      if (user?.role !== "tenant") {
        alert("Only tenants can save rooms.");
        return;
      }

      setSaveLoading(true);

      if (isSaved) {
        await removeSavedRoom(id);
        setIsSaved(false);
      } else {
        await saveRoom(id);
        setIsSaved(true);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update saved room.");
    } finally {
      setSaveLoading(false);
    }
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();

    setInquirySuccess("");
    setInquiryError("");

    if (!isAuthenticated) {
      setInquiryError("Please login as a tenant to send inquiry.");
      return;
    }

    if (user?.role !== "tenant") {
      setInquiryError("Only tenants can send inquiries.");
      return;
    }

    if (!inquiryMessage || !inquiryPhone) {
      setInquiryError("Please provide your message and phone number.");
      return;
    }

    try {
      setInquiryLoading(true);

      await createInquiry({
        roomId: id,
        message: inquiryMessage,
        phone: inquiryPhone,
      });

      setInquirySuccess(
        "Inquiry sent successfully. The landlord can now contact you.",
      );
      setInquiryMessage("");
      setInquiryPhone("");
    } catch (error) {
      setInquiryError(
        error.response?.data?.message || "Unable to send inquiry.",
      );
    } finally {
      setInquiryLoading(false);
    }
  };

  const handleVisitSubmit = async (e) => {
    e.preventDefault();

    setVisitSuccess("");
    setVisitError("");

    if (!isAuthenticated) {
      setVisitError("Please login as a tenant to request a visit.");
      return;
    }

    if (user?.role !== "tenant") {
      setVisitError("Only tenants can request visits.");
      return;
    }

    if (!visitDate || !visitTime || !visitPhone) {
      setVisitError("Please provide visit date, time, and phone number.");
      return;
    }

    try {
      setVisitLoading(true);

      await createVisitRequest({
        roomId: id,
        visitDate,
        visitTime,
        phone: visitPhone,
        message: visitMessage,
      });

      setVisitSuccess("Visit request sent successfully.");
      setVisitDate("");
      setVisitTime("");
      setVisitPhone("");
      setVisitMessage("");
    } catch (error) {
      console.log(
        "Visit Request Error:",
        error.response?.data || error.message,
      );

      setVisitError(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Unable to send visit request. Check backend route or server console.",
      );
    } finally {
      setVisitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="h-[600px] animate-pulse rounded-3xl bg-white shadow-sm" />
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center md:px-8">
        <h1 className="text-2xl font-extrabold text-slate-950">
          Room not found
        </h1>

        <p className="mt-3 text-slate-600">
          {error || "The room listing could not be found."}
        </p>

        <Link
          to="/rooms"
          className="mt-6 inline-block rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white"
        >
          Back to Rooms
        </Link>
      </div>
    );
  }

  const imageUrl =
    room.images?.[0] ||
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80";

  const availableDate = room.availableFrom
    ? new Date(room.availableFrom).toLocaleDateString()
    : "Available soon";

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <Link
          to="/rooms"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm hover:text-emerald-700"
        >
          <FiArrowLeft />
          Back to Rooms
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <img
                src={imageUrl}
                alt={room.title}
                className="h-[430px] w-full object-cover"
              />
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    <FiCheckCircle />
                    Verified Listing
                  </div>

                  <h1 className="text-3xl font-extrabold text-slate-950 md:text-4xl">
                    {room.title}
                  </h1>

                  <p className="mt-3 flex items-center gap-2 text-slate-600">
                    <FiMapPin className="text-emerald-600" />
                    {room.address}, {room.area}, {room.city}
                  </p>
                </div>

                <div className="rounded-3xl bg-slate-50 px-5 py-4 text-right">
                  <p className="text-sm text-slate-500">Monthly Rent</p>
                  <p className="text-2xl font-extrabold text-slate-950">
                    Rs. {room.rent?.toLocaleString()}
                  </p>
                </div>
              </div>

              <p className="mt-7 leading-8 text-slate-600">
                {room.description}
              </p>

              <div className="mt-7 grid gap-4 md:grid-cols-4">
                <InfoBox
                  icon={FiHome}
                  label="Type"
                  value={roomTypeLabels[room.roomType] || room.roomType}
                />

                <InfoBox
                  icon={FiCalendar}
                  label="Available From"
                  value={availableDate}
                />

                <InfoBox
                  icon={FiEye}
                  label="Views"
                  value={`${room.views || 0}`}
                />

                <InfoBox
                  icon={FiUser}
                  label="Preferred"
                  value={
                    preferredTenantLabels[room.preferredTenant] ||
                    room.preferredTenant ||
                    "Anyone"
                  }
                />
              </div>

              {room.nearbyLandmark && (
                <div className="mt-7 rounded-3xl bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Nearby Landmark
                  </p>
                  <p className="mt-2 font-semibold text-slate-800">
                    {room.nearbyLandmark}
                  </p>
                </div>
              )}

              <div className="mt-7">
                <h2 className="text-xl font-extrabold text-slate-950">
                  Facilities
                </h2>

                <div className="mt-4 flex flex-wrap gap-3">
                  {room.facilities?.length > 0 ? (
                    room.facilities.map((facility) => (
                      <span
                        key={facility}
                        className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700"
                      >
                        {facility}
                      </span>
                    ))
                  ) : (
                    <p className="text-slate-500">No facilities listed.</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-7 shadow-sm lg:sticky lg:top-28">
            <h2 className="text-xl font-extrabold text-slate-950">
              Contact Landlord
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Contact the landlord, send an inquiry, or request a visit for this
              room.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase text-slate-500">
                  Landlord
                </p>
                <p className="mt-1 font-bold text-slate-950">
                  {room.landlord?.fullName || "Landlord"}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase text-slate-500">
                  Phone
                </p>
                <p className="mt-1 flex items-center gap-2 font-bold text-slate-950">
                  <FiPhone className="text-emerald-600" />
                  {room.contactPhone}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase text-slate-500">
                  Deposit
                </p>
                <p className="mt-1 font-bold text-slate-950">
                  Rs. {room.deposit?.toLocaleString() || 0}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveToggle}
              disabled={saveLoading}
              className={`mt-6 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold ${
                isSaved
                  ? "bg-rose-50 text-rose-600 hover:bg-rose-100"
                  : "bg-emerald-600 text-white hover:bg-emerald-700"
              } disabled:cursor-not-allowed disabled:opacity-70`}
            >
              <FiHeart className={isSaved ? "fill-current" : ""} />
              {saveLoading
                ? "Updating..."
                : isSaved
                  ? "Remove from Saved"
                  : "Save Room"}
            </button>

            <form onSubmit={handleInquirySubmit} className="mt-6">
              <h3 className="text-sm font-extrabold text-slate-950">
                Send Inquiry
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Send your message and phone number to the landlord.
              </p>

              {inquirySuccess && (
                <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                  {inquirySuccess}
                </div>
              )}

              {inquiryError && (
                <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                  {inquiryError}
                </div>
              )}

              <div className="mt-4">
                <label className="text-xs font-bold uppercase text-slate-500">
                  Your Phone
                </label>
                <input
                  type="text"
                  value={inquiryPhone}
                  onChange={(e) => setInquiryPhone(e.target.value)}
                  placeholder="9800000000"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
                />
              </div>

              <div className="mt-4">
                <label className="text-xs font-bold uppercase text-slate-500">
                  Message
                </label>
                <textarea
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  rows="4"
                  placeholder="Hello, I am interested in this room..."
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={inquiryLoading}
                className="mt-4 w-full rounded-2xl bg-slate-950 px-5 py-3.5 text-sm font-bold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {inquiryLoading ? "Sending..." : "Send Inquiry"}
              </button>
            </form>

            <form
              onSubmit={handleVisitSubmit}
              className="mt-6 border-t border-slate-200 pt-6"
            >
              <h3 className="text-sm font-extrabold text-slate-950">
                Request Visit
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Choose your preferred visit date and time.
              </p>

              {visitSuccess && (
                <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                  {visitSuccess}
                </div>
              )}

              {visitError && (
                <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                  {visitError}
                </div>
              )}

              <div className="mt-4">
                <label className="text-xs font-bold uppercase text-slate-500">
                  Visit Date
                </label>
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
                />
              </div>

              <div className="mt-4">
                <label className="text-xs font-bold uppercase text-slate-500">
                  Visit Time
                </label>
                <input
                  type="text"
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  placeholder="10:30 AM"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
                />
              </div>

              <div className="mt-4">
                <label className="text-xs font-bold uppercase text-slate-500">
                  Phone
                </label>
                <input
                  type="text"
                  value={visitPhone}
                  onChange={(e) => setVisitPhone(e.target.value)}
                  placeholder="9800000000"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
                />
              </div>

              <div className="mt-4">
                <label className="text-xs font-bold uppercase text-slate-500">
                  Message Optional
                </label>
                <textarea
                  value={visitMessage}
                  onChange={(e) => setVisitMessage(e.target.value)}
                  rows="3"
                  placeholder="I would like to visit this room..."
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={visitLoading}
                className="mt-4 w-full rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-bold text-emerald-700 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {visitLoading ? "Sending..." : "Request Visit"}
              </button>
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
};

const InfoBox = ({ icon: Icon, label, value }) => {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
        <Icon />
      </div>

      <p className="mt-3 text-xs font-bold uppercase text-slate-500">{label}</p>

      <p className="mt-1 font-bold text-slate-950">{value}</p>
    </div>
  );
};

export default RoomDetails;
