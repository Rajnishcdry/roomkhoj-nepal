import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getDashboardPath } from "../utils/getDashboardPath";
import {
  FiMapPin,
  FiSearch,
  FiShield,
  FiSliders,
  FiStar,
  FiUsers,
} from "react-icons/fi";

const popularAreas = [
  "Baneshwor",
  "Putalisadak",
  "Koteshwor",
  "Chabahil",
  "Balkhu",
  "Kalanki",
];

const features = [
  {
    icon: FiShield,
    title: "Verified Listings",
    description:
      "Room and flat listings are reviewed before being visible, helping tenants avoid fake posts and unreliable contacts.",
  },
  {
    icon: FiSliders,
    title: "Smart Filters",
    description:
      "Filter rooms and flats by area, price, type, facilities, availability, and tenant preferences.",
  },
  {
    icon: FiUsers,
    title: "Direct Landlord Contact",
    description:
      "Tenants can send inquiries and visit requests directly to landlords without depending on brokers.",
  },
];

const Home = () => {
  const { user, isAuthenticated } = useAuth();

  const listRoomPath =
    isAuthenticated && user?.role === "landlord"
      ? "/landlord/add-room"
      : isAuthenticated
        ? getDashboardPath(user)
        : "/register";

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-200/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-8 lg:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm">
              <FiMapPin />
              Room and flat rental platform for Kathmandu
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl lg:text-6xl">
              Find verified rooms and flats in Kathmandu.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              RoomKhoj Nepal helps tenants search safe, affordable, and verified
              rooms or flats based on area, rent, facilities, and availability.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/rooms"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700"
              >
                <FiSearch />
                Search Rooms
              </Link>

              <Link
                to={listRoomPath}
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-bold text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
              >
                List Your Room
              </Link>
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-5">
              <div>
                <p className="text-2xl font-bold text-slate-950">100+</p>
                <p className="text-sm text-slate-500">Listings</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-slate-950">20+</p>
                <p className="text-sm text-slate-500">Areas</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-slate-950">3</p>
                <p className="text-sm text-slate-500">User Roles</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-200">
              <div className="overflow-hidden rounded-[1.5rem] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
                  alt="Room interior"
                  className="h-[420px] w-full object-cover"
                />
              </div>

              <div className="mt-4 rounded-3xl bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Furnished Room in Baneshwor
                    </h3>

                    <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                      <FiMapPin /> Near Baneshwor Chowk
                    </p>
                  </div>

                  <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    Verified
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xl font-extrabold text-slate-950">
                    Rs. 12,000
                    <span className="text-sm font-medium text-slate-500">
                      /month
                    </span>
                  </p>

                  <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                    <FiStar className="fill-current" />
                    4.8
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-4 hidden rounded-3xl bg-white p-4 shadow-xl md:block">
              <p className="text-sm font-semibold text-slate-900">
                Popular Areas
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {popularAreas.slice(0, 4).map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
            Why RoomKhoj?
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-950 md:text-4xl">
            Built for tenants, landlords, and platform safety.
          </h2>

          <p className="mt-4 text-slate-600">
            The platform is designed with real-world rental problems in mind:
            fake listings, lack of filters, broker dependency, and poor
            communication.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-xl text-emerald-700">
                  <Icon />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-950">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
