import { useState } from "react";
import { Link } from "react-router-dom";

export default function DashboardNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="font-bold text-lg"><Link to={'/'}>MyDashboard</Link></h1>

      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="bg-sky-500 px-5 py-2 rounded-full flex items-center gap-2 hover:bg-sky-600"
        >
          👤 Profile
        </button>

        {open && (
          <div className="absolute right-0 mt-3 bg-white text-black rounded-xl shadow w-40 overflow-hidden">
            <button className="block w-full text-left px-4 py-2 hover:bg-slate-100">
              Profile
            </button>
            <button className="block w-full text-left px-4 py-2 hover:bg-slate-100">
              <Link to={'/login'}>Logout</Link>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
