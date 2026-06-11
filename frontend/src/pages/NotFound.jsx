import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="text-center">
        <h1 className="text-7xl font-extrabold text-emerald-600">404</h1>
        <p className="mt-4 text-xl font-bold text-slate-900">Page not found</p>
        <p className="mt-2 text-slate-600">
          The page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
