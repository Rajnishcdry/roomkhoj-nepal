const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 md:px-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900">RoomKhoj Nepal</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
            Helping students find safe, affordable, and verified rooms near
            colleges and major areas of Kathmandu.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">Platform</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Find Rooms</li>
            <li>Verified Landlords</li>
            <li>Room Visit Requests</li>
            <li>Admin Approved Listings</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Kathmandu, Nepal</li>
            <li>support@roomkhoj.com</li>
            <li>For students and landlords</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} RoomKhoj Nepal. Built with MERN Stack.
      </div>
    </footer>
  );
};

export default Footer;
