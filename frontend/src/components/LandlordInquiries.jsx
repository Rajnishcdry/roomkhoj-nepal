import { useEffect, useState } from "react";
import { FiMessageCircle, FiRefreshCw } from "react-icons/fi";
import {
  getLandlordInquiries,
  updateInquiryStatus,
} from "../services/inquiryService";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  contacted: "bg-emerald-50 text-emerald-700",
  closed: "bg-slate-100 text-slate-700",
};

const LandlordInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [error, setError] = useState("");

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getLandlordInquiries();
      setInquiries(data.inquiries || []);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to fetch inquiries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleStatusUpdate = async (inquiryId, status) => {
    try {
      setActionLoadingId(inquiryId);
      await updateInquiryStatus(inquiryId, status);
      await fetchInquiries();
    } catch (error) {
      alert(
        error.response?.data?.message || "Unable to update inquiry status.",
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
            <FiMessageCircle className="text-emerald-600" />
            Received Inquiries
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Messages received from interested tenants.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchInquiries}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200"
        >
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      {loading && (
        <p className="text-sm text-slate-500">Loading inquiries...</p>
      )}

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700">
          {error}
        </div>
      )}

      {!loading && !error && inquiries.length === 0 && (
        <div className="rounded-3xl bg-slate-50 p-8 text-center">
          <h3 className="font-extrabold text-slate-950">
            No inquiries received yet
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Inquiries will appear here when tenants contact you.
          </p>
        </div>
      )}

      {!loading && !error && inquiries.length > 0 && (
        <div className="space-y-4">
          {inquiries.map((inquiry) => {
            const isLoading = actionLoadingId === inquiry._id;

            return (
              <div
                key={inquiry._id}
                className="rounded-3xl border border-slate-200 p-4"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-950">
                      {inquiry.room?.title || "Room listing"}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {inquiry.room?.area}, {inquiry.room?.city} • Rs.{" "}
                      {inquiry.room?.rent?.toLocaleString()}/month
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {inquiry.message}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-bold capitalize ${
                      statusStyles[inquiry.status] ||
                      "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {inquiry.status}
                  </span>
                </div>

                <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm text-slate-600">
                  Tenant:{" "}
                  <span className="font-bold text-slate-900">
                    {inquiry.tenant?.fullName || "Tenant"}
                  </span>{" "}
                  • Email:{" "}
                  <span className="font-bold text-slate-900">
                    {inquiry.tenant?.email || "N/A"}
                  </span>{" "}
                  • Phone:{" "}
                  <span className="font-bold text-slate-900">
                    {inquiry.phone}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {inquiry.status !== "contacted" && (
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() =>
                        handleStatusUpdate(inquiry._id, "contacted")
                      }
                      className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                    >
                      Mark Contacted
                    </button>
                  )}

                  {inquiry.status !== "closed" && (
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => handleStatusUpdate(inquiry._id, "closed")}
                      className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 disabled:opacity-60"
                    >
                      Close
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

export default LandlordInquiries;
