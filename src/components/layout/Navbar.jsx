import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.jsx";

function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30" : "text-slate-600 hover:bg-white/70"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/65 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-lg font-semibold text-amber-300 shadow-lg">
            N
          </span>
          <div>
            <p className="text-base font-semibold tracking-tight text-slate-900">Northstar Store</p>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Curated essentials</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink to={isAuthenticated ? "/admin" : "/admin/login"} className={navLinkClass}>
            Admin
          </NavLink>
          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
            >
              Logout
            </button>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
