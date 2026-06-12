import { useEffect, useMemo, useState } from "react";
import { FiRefreshCw, FiShield, FiUserCheck, FiUserX, FiUsers } from "react-icons/fi";
import {
  adminGetAllUsers,
  adminGetUserStats,
  adminToggleUserBlock,
  adminToggleUserVerification,
} from "../services/userService";

const roleStyles = {
  tenant: "bg-blue-50 text-blue-700",
  landlord: "bg-emerald-50 text-emerald-700",
  admin: "bg-purple-50 text-purple-700",
};

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const [usersData, statsData] = await Promise.all([
        adminGetAllUsers(),
        adminGetUserStats(),
      ]);
      setUsers(usersData.users || []);
      setStats(statsData.stats || {});
    } catch (error) {
      setError(error.response?.data?.message || "Unable to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    if (filter === "all") return users;
    if (filter === "blocked") return users.filter((user) => user.isBlocked);
    if (filter === "verified") return users.filter((user) => user.isVerified);
    return users.filter((user) => user.role === filter);
  }, [users, filter]);

  const handleVerify = async (userId) => {
    try {
      setActionLoadingId(userId);
      await adminToggleUserVerification(userId);
      await fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update verification.");
    } finally {
      setActionLoadingId("");
    }
  };

  const handleBlock = async (userId) => {
    try {
      setActionLoadingId(userId);
      await adminToggleUserBlock(userId);
      await fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update block status.");
    } finally {
      setActionLoadingId("");
    }
  };

  return (
    <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-950">
            <FiUsers className="text-emerald-600" /> User Management
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Verify landlords, block suspicious accounts, and monitor platform users.
          </p>
        </div>
        <button type="button" onClick={fetchUsers} className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200">
          <FiRefreshCw /> Refresh
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <MiniStat label="Users" value={stats.totalUsers} icon={FiUsers} />
        <MiniStat label="Tenants" value={stats.tenants} icon={FiUsers} />
        <MiniStat label="Landlords" value={stats.landlords} icon={FiShield} />
        <MiniStat label="Verified" value={stats.verifiedUsers} icon={FiUserCheck} />
        <MiniStat label="Blocked" value={stats.blockedUsers} icon={FiUserX} />
      </div>

      <select value={filter} onChange={(e) => setFilter(e.target.value)} className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-emerald-400 focus:bg-white">
        <option value="all">All Users</option>
        <option value="tenant">Tenants</option>
        <option value="landlord">Landlords</option>
        <option value="admin">Admins</option>
        <option value="verified">Verified</option>
        <option value="blocked">Blocked</option>
      </select>

      {loading && <p className="text-sm text-slate-500">Loading users...</p>}
      {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700">{error}</div>}

      {!loading && !error && filteredUsers.length === 0 && (
        <div className="rounded-3xl bg-slate-50 p-8 text-center text-slate-600">No users found.</div>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <div className="space-y-4">
          {filteredUsers.map((user) => {
            const isLoading = actionLoadingId === user._id;
            return (
              <div key={user._id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 p-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-slate-950">{user.fullName}</h3>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${roleStyles[user.role] || "bg-slate-100 text-slate-700"}`}>{user.role}</span>
                    {user.isVerified && <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Verified</span>}
                    {user.isBlocked && <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700">Blocked</span>}
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{user.email} • {user.phone}</p>
                  {user.address && <p className="mt-1 text-sm text-slate-500">{user.address}</p>}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button type="button" disabled={isLoading} onClick={() => handleVerify(user._id)} className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100 disabled:opacity-60">
                    {user.isVerified ? "Unverify" : "Verify"}
                  </button>
                  {user.role !== "admin" && (
                    <button type="button" disabled={isLoading} onClick={() => handleBlock(user._id)} className="rounded-full bg-rose-50 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 disabled:opacity-60">
                      {user.isBlocked ? "Unblock" : "Block"}
                    </button>
                  )}
                  {isLoading && <span className="rounded-full bg-slate-50 px-4 py-2 text-xs font-bold text-slate-500">Updating...</span>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const MiniStat = ({ label, value, icon: Icon }) => (
  <div className="rounded-3xl bg-slate-50 p-4">
    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm"><Icon /></div>
    <p className="mt-3 text-xs font-bold uppercase text-slate-500">{label}</p>
    <p className="text-2xl font-extrabold text-slate-950">{value || 0}</p>
  </div>
);

export default AdminUsers;
