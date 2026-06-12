export const getDashboardPath = (user) => {
  if (!user) return "/login";

  if (user.role === "landlord") {
    return "/landlord/dashboard";
  }

  if (user.role === "admin") {
    return "/admin/dashboard";
  }

  return "/dashboard";
};
