import API from "./api";

export const updateProfile = async (profileData) => {
  const response = await API.put("/users/profile", profileData);
  return response.data;
};

export const changePassword = async (passwordData) => {
  const response = await API.put("/users/change-password", passwordData);
  return response.data;
};

export const adminGetAllUsers = async () => {
  const response = await API.get("/users/admin/all");
  return response.data;
};

export const adminGetUserStats = async () => {
  const response = await API.get("/users/admin/stats");
  return response.data;
};

export const adminToggleUserVerification = async (userId) => {
  const response = await API.patch(`/users/admin/${userId}/verify`);
  return response.data;
};

export const adminToggleUserBlock = async (userId) => {
  const response = await API.patch(`/users/admin/${userId}/block`);
  return response.data;
};
