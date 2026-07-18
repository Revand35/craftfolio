import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

const emptyForm = { title: "", description: "" };

export default function PortfolioForm({ initialData, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (initialData) {
      setForm({ title: initialData.title ?? "", description: initialData.description ?? "" });
      setPreview(initialData.image_url ?? null);
    } else {
      setForm(emptyForm);
      setPreview(null);
    }
    setImageFile(null);
  }, [initialData]);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ ...form, imageFile });
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onSubmit={handleSubmit}
      className="panel pixel-border flex flex-col gap-5 rounded-pixel p-6"
    >
      <h2 className="font-display text-sm text-ink">
        {initialData ? "Edit Karya" : "Tambah Karya Baru"}
      </h2>

      <label className="flex flex-col gap-1.5 text-lg text-ink">
        Judul
        <input
          type="text"
          required
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          className="rounded-pixel border-2 border-border bg-surface px-4 py-2.5 text-lg outline-none focus:border-grass"
          placeholder="Judul proyek"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-lg text-ink">
        Deskripsi
        <textarea
          required
          rows={4}
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          className="resize-none rounded-pixel border-2 border-border bg-surface px-4 py-2.5 text-lg outline-none focus:border-grass"
          placeholder="Ceritakan tentang proyek ini…"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-lg text-ink">
        Foto {initialData && <span className="text-muted">(kosongkan jika tidak diganti)</span>}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="rounded-pixel border-2 border-dashed border-border bg-surface px-4 py-2.5 text-lg file:mr-4 file:rounded-pixel file:border-0 file:bg-grass file:px-4 file:py-1.5 file:font-display file:text-[9px] file:text-ink file:shadow-pixel-sm"
        />
      </label>

      {preview && (
        <img
          src={preview}
          alt="Pratinjau"
          className="h-40 w-full rounded-pixel border-2 border-border object-cover"
        />
      )}

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Menyimpan…" : initialData ? "Simpan Perubahan" : "Tambah Karya"}
        </Button>
        {initialData && (
          <Button type="button" variant="ghost" onClick={onCancel} disabled={submitting}>
            Batal
          </Button>
        )}
      </div>
    </motion.form>
  );
}
