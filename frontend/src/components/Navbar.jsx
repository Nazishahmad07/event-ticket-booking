import { Link, useNavigate } from "react-router-dom";
import { Ticket, LogOut, CalendarDays } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className="container h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-black text-xl text-slate-900"
        >
          <span className="bg-brand text-white rounded-xl p-2">
            <Ticket size={19} />
          </span>
          Evently<span className="text-brand">.</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm font-semibold">
          <Link to="/" className="text-slate-600 hover:text-brand">
            Explore
          </Link>
          {user && (
            <Link
              to="/bookings"
              className="text-slate-600 hover:text-brand flex gap-1"
            >
              <CalendarDays size={17} /> My bookings
            </Link>
          )}
          {user?.role === "admin" && (
            <Link to="/admin" className="text-slate-600 hover:text-brand">
              Admin
            </Link>
          )}
          {user ? (
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="flex items-center gap-1 text-slate-600"
            >
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-brand text-white px-4 py-2 rounded-xl"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
