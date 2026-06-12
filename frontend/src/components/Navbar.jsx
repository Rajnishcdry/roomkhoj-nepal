import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiSearch, FiUserPlus, FiLogOut, FiGrid } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-emerald-600 font-semibold"
      : "text-slate-600 hover:text-emerald-600 transition";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-bold text-white shadow-sm">
            R
          </div>

          <div>
            <h1 className="text-xl font-bold leading-none text-slate-900">
              RoomKhoj
            </h1>
            <p className="text-xs font-medium text-slate-500">
              Tenant Rentals Nepal
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/rooms" className={navLinkClass}>
            Rooms
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          {isAuthenticated && (
            <NavLink
              to={
                user?.role === "landlord"
                  ? "/landlord/dashboard"
                  : user?.role === "admin"
                    ? "/admin/dashboard"
                    : "/dashboard"
              }
              className={navLinkClass}
            >
              Dashboard
            </NavLink>
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <Link
                to={
                  user?.role === "landlord"
                    ? "/landlord/dashboard"
                    : user?.role === "admin"
                      ? "/admin/dashboard"
                      : "/dashboard"
                }
                className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                {user?.fullName?.split(" ")[0]} • {user?.role}
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <Link
            to="/rooms"
            className="rounded-full bg-slate-100 p-2 text-slate-700"
          >
            <FiSearch />
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="rounded-full bg-emerald-600 p-2 text-white"
              >
                <FiGrid />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-rose-50 p-2 text-rose-600"
              >
                <FiLogOut />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-emerald-600 p-2 text-white"
            >
              <FiUserPlus />
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
