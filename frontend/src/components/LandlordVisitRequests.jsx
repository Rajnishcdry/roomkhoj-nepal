import { useEffect, useState } from "react";
import { FiCalendar, FiRefreshCw } from "react-icons/fi";
import {
  getLandlordVisitRequests,
  updateVisitRequestStatus,
} from "../services/visitRequestService";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  completed: "bg-blue-50 text-blue-700",
  cancelled: "bg-slate-100 text-slate-700",
};

const LandlordVisitRequests = () => {
  const [visitRequests, setVisitRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [error, setError] = useState("");

  const fetchVisitRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getLandlordVisitRequests();
      setVisitRequests(data.visitRequests || []);
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to fetch visit requests.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisitRequests();
  }, []);

  const handleStatusUpdate = async (visitRequestId, status) => {
    try {
      setActionLoadingId(visitRequestId);

      const note =
        status === "approved"
          ? "Your visit request has been approved."
          : status === "rejected"
            ? "Sorry, this visit request has been rejected."
            : status === "completed"
              ? "Visit completed."
              : "";

      await updateVisitRequestStatus(visitRequestId, status, note);
      await fetchVisitRequests();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to update visit request status.",
      );
    } finally {
      setActionLoadingId("");
    }
  };

  return (
    <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-950">
            <FiCalendar className="text-emerald-600" />
            Visit Requests
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Approve or reject requested room visits.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchVisitRequests}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200"
        >
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      {loading && (
        <p className="text-sm text-slate-500">Loading visit requests...</p>
      )}

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700">
          {error}
        </div>
      )}

      {!loading && !error && visitRequests.length === 0 && (
        <div className="rounded-3xl bg-slate-50 p-8 text-center">
          <h3 className="font-extrabold text-slate-950">
            No visit requests yet
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Visit requests will appear here when tenants request a visit.
          </p>
        </div>
      )}

      {!loading && !error && visitRequests.length > 0 && (
        <div className="space-y-4">
          {visitRequests.map((visit) => {
            const isLoading = actionLoadingId === visit._id;

            return (
              <div
                key={visit._id}
                className="rounded-3xl border border-slate-200 p-4"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-950">
                      {visit.room?.title || "Room listing"}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {visit.room?.area}, {visit.room?.city} • Rs.{" "}
                      {visit.room?.rent?.toLocaleString()}/month
                    </p>

                    <p className="mt-3 text-sm text-slate-600">
                      Visit Date:{" "}
                      <span className="font-bold text-slate-900">
                        {new Date(visit.visitDate).toLocaleDateString()}
                      </span>{" "}
                      • Time:{" "}
                      <span className="font-bold text-slate-900">
                        {visit.visitTime}
                      </span>
                    </p>

                    {visit.message && (
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {visit.message}
                      </p>
                    )}
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-bold capitalize ${
                      statusStyles[visit.status] ||
                      "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {visit.status}
                  </span>
                </div>

                <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm text-slate-600">
                  Tenant:{" "}
                  <span className="font-bold text-slate-900">
                    {visit.tenant?.fullName || "Tenant"}
                  </span>{" "}
                  • Email:{" "}
                  <span className="font-bold text-slate-900">
                    {visit.tenant?.email || "N/A"}
                  </span>{" "}
                  • Phone:{" "}
                  <span className="font-bold text-slate-900">
                    {visit.phone}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {visit.status !== "approved" && (
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => handleStatusUpdate(visit._id, "approved")}
                      className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                    >
                      Approve
                    </button>
                  )}

                  {visit.status !== "rejected" && (
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => handleStatusUpdate(visit._id, "rejected")}
                      className="rounded-full bg-rose-50 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 disabled:opacity-60"
                    >
                      Reject
                    </button>
                  )}

                  {visit.status !== "completed" && (
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => handleStatusUpdate(visit._id, "completed")}
                      className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 disabled:opacity-60"
                    >
                      Mark Completed
                    </button>
                  )}

                  {isLoading && (
                    <span className="rounded-full bg-slate-50 px-4 py-2 text-xs font-bold text-slate-500">
                      Updating...
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LandlordVisitRequests;
