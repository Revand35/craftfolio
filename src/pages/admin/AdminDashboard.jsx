import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { usePortfolios } from "@/hooks/usePortfolios";
import { createPortfolio, updatePortfolio, deletePortfolio } from "@/services/portfolioService";
import ProtectedRoute from "@/components/admin/ProtectedRoute";
import PortfolioForm from "@/components/admin/PortfolioForm";
import PortfolioTable from "@/components/admin/PortfolioTable";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

function DashboardContent() {
  const navigate = useNavigate();
  const { portfolios, loading, error, refetch } = usePortfolios();
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/admin/login");
  }

  async function handleSubmit(values) {
    setSubmitting(true);
    setFeedback(null);
    try {
      if (editing) {
        await updatePortfolio(editing.id, {
          ...values,
          previousImagePath: values.imageFile ? editing.image_path : null,
        });
        setFeedback({ type: "success", message: "Karya berhasil diperbarui." });
      } else {
        await createPortfolio(values);
        setFeedback({ type: "success", message: "Karya baru berhasil ditambahkan." });
      }
      setEditing(null);
      await refetch();
    } catch (err) {
      setFeedback({ type: "error", message: err.message ?? "Terjadi kesalahan." });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(portfolio) {
    if (!confirm(`Hapus karya "${portfolio.title}"?`)) return;
    try {
      await deletePortfolio(portfolio.id, portfolio.image_path);
      await refetch();
    } catch (err) {
      setFeedback({ type: "error", message: err.message ?? "Gagal menghapus karya." });
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b-4 border-border bg-bg-alt py-6">
        <Container className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-base text-ink">Dashboard Admin</h1>
            <p className="mt-1 text-lg text-muted">Kelola karya portofolio.</p>
          </div>
          <Button variant="ghost" onClick={handleLogout}>
            Keluar
          </Button>
        </Container>
      </header>

      <Container className="grid gap-8 py-10 lg:grid-cols-[380px_1fr]">
        <PortfolioForm
          key={editing?.id ?? "new"}
          initialData={editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
          submitting={submitting}
        />

        <div className="flex flex-col gap-4">
          {feedback && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`panel pixel-border rounded-pixel px-4 py-3 text-lg ${
                feedback.type === "success" ? "text-grass" : "text-red-300"
              }`}
            >
              {feedback.message}
            </motion.p>
          )}

          {loading ? (
            <div className="panel h-64 animate-pulse rounded-pixel" />
          ) : error ? (
            <p className="panel pixel-border rounded-pixel p-4 text-lg text-red-300">
              {error}
            </p>
          ) : (
            <PortfolioTable
              portfolios={portfolios}
              onEdit={setEditing}
              onDelete={handleDelete}
            />
          )}
        </div>
      </Container>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
