import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.jsx";

function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ username: "admin", password: "admin123" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTo = location.state?.from || "/admin";

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");
      await login(form);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-fade mx-auto grid max-w-5xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[36px] bg-slate-950 p-8 text-white sm:p-10">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Admin access</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight">Manage products with a focused, lightweight workflow.</h1>
        <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
          Sign in to create products, edit existing entries, and remove items from the catalog. The demo backend
          accepts the default admin credentials shown in the form.
        </p>
        <Link to="/" className="mt-8 inline-flex text-sm font-medium text-amber-300 transition hover:text-amber-200">
          Return to storefront
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel rounded-[36px] p-8 sm:p-10">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-amber-700">Login</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">Admin panel sign in</h2>
        </div>

        <div className="mt-8 space-y-5">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Username</span>
            <input
              value={form.username}
              onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="admin"
              required
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="admin123"
              required
            />
          </label>
        </div>

        {error ? (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="mt-8 w-full rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </section>
  );
}

export default AdminLoginPage;
