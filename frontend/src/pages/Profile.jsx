import { useEffect, useState } from "react";
import { FiLock, FiRefreshCw, FiSave, FiUser } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { changePassword, updateProfile } from "../services/userService";

const Profile = () => {
  const { user, refreshUser } = useAuth();

  const [profileData, setProfileData] = useState({
    fullName: "",
    phone: "",
    address: "",
    avatar: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setProfileData({
        fullName: user.fullName || "",
        phone: user.phone || "",
        address: user.address || "",
        avatar: user.avatar || "",
      });
    }
  }, [user]);

  const handleProfileChange = (e) => {
    setProfileData((previous) => ({ ...previous, [e.target.name]: e.target.value }));
  };

  const handlePasswordChange = (e) => {
    setPasswordData((previous) => ({ ...previous, [e.target.name]: e.target.value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMessage("");
    setError("");

    try {
      setProfileLoading(true);
      await updateProfile(profileData);
      await refreshUser();
      setProfileMessage("Profile updated successfully.");
    } catch (error) {
      setError(error.response?.data?.message || "Unable to update profile.");
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMessage("");
    setError("");

    if (!passwordData.currentPassword || !passwordData.newPassword) {
      setError("Please enter current password and new password.");
      return;
    }

    try {
      setPasswordLoading(true);
      await changePassword(passwordData);
      setPasswordMessage("Password changed successfully.");
      setPasswordData({ currentPassword: "", newPassword: "" });
    } catch (error) {
      setError(error.response?.data?.message || "Unable to change password.");
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
            Profile
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-950 md:text-4xl">
            Manage your RoomKhoj account.
          </h1>
          <p className="mt-3 text-slate-600">
            Update your contact details and password from one place.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleProfileSubmit}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-950">
              <FiUser className="text-emerald-600" /> Profile Information
            </h2>

            {profileMessage && (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                {profileMessage}
              </div>
            )}

            <InputField label="Full Name" name="fullName" value={profileData.fullName} onChange={handleProfileChange} />
            <InputField label="Email" value={user?.email || ""} disabled />
            <InputField label="Phone" name="phone" value={profileData.phone} onChange={handleProfileChange} />
            <InputField label="Address" name="address" value={profileData.address} onChange={handleProfileChange} />
            <InputField label="Avatar URL" name="avatar" value={profileData.avatar} onChange={handleProfileChange} />

            <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              Role: <span className="font-bold capitalize text-slate-950">{user?.role}</span>
              {" • "}
              Status: <span className="font-bold text-slate-950">{user?.isVerified ? "Verified" : "Not Verified"}</span>
            </div>

            <button
              type="submit"
              disabled={profileLoading}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              {profileLoading ? <FiRefreshCw /> : <FiSave />}
              {profileLoading ? "Saving..." : "Save Profile"}
            </button>
          </form>

          <form
            onSubmit={handlePasswordSubmit}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-950">
              <FiLock className="text-emerald-600" /> Change Password
            </h2>

            {passwordMessage && (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                {passwordMessage}
              </div>
            )}

            <InputField
              label="Current Password"
              name="currentPassword"
              type="password"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
            />
            <InputField
              label="New Password"
              name="newPassword"
              type="password"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
            />

            <button
              type="submit"
              disabled={passwordLoading}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-60"
            >
              {passwordLoading ? <FiRefreshCw /> : <FiLock />}
              {passwordLoading ? "Updating..." : "Change Password"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const InputField = ({ label, disabled = false, ...props }) => (
  <div className="mt-5">
    <label className="text-sm font-semibold text-slate-700">{label}</label>
    <input
      disabled={disabled}
      className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white disabled:cursor-not-allowed disabled:text-slate-500"
      {...props}
    />
  </div>
);

export default Profile;
