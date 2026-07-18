import { useState } from "react";
import { motion } from "framer-motion";
import { Navigate, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/hooks/useAuth";
import Button from "@/components/ui/Button";

export default function AdminLogin() {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (!loading && isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    setSubmitting(false);

    if (signInError) {
      setError("Email atau password salah.");
      return;
    }

    navigate("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-sky-gradient px-4">
      <motion.form
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        onSubmit={handleSubmit}
        className="panel pixel-border w-full max-w-sm rounded-pixel p-8"
      >
        <h1 className="font-display text-lg text-ink">Admin Login</h1>
        <p className="mt-2 text-lg text-muted">Masuk untuk mengelola karya portofolio.</p>

        <div className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-lg text-ink">
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="rounded-pixel border-2 border-border bg-surface px-4 py-2.5 text-lg outline-none focus:border-grass"
              placeholder="admin@example.com"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-lg text-ink">
            Password
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              className="rounded-pixel border-2 border-border bg-surface px-4 py-2.5 text-lg outline-none focus:border-grass"
              placeholder="••••••••"
            />
          </label>

          {error && <p className="text-lg text-red-400">{error}</p>}

          <Button type="submit" disabled={submitting} className="mt-2 w-full">
            {submitting ? "Memproses…" : "Masuk"}
          </Button>
        </div>
      </motion.form>
    </div>
  );
}
