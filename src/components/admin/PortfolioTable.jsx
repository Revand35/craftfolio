import { formatDate } from "@/lib/utils";

export default function PortfolioTable({ portfolios, onEdit, onDelete }) {
  if (portfolios.length === 0) {
    return (
      <p className="panel pixel-border rounded-pixel p-8 text-center text-lg text-muted">
        Belum ada karya. Tambahkan karya pertamamu di form sebelah kiri.
      </p>
    );
  }

  return (
    <div className="panel pixel-border overflow-x-auto rounded-pixel">
      <table className="w-full min-w-[560px] text-left text-lg">
        <thead className="border-b-2 border-border font-display text-[9px] uppercase tracking-wide text-muted">
          <tr>
            <th className="px-5 py-4">Foto</th>
            <th className="px-5 py-4">Judul</th>
            <th className="px-5 py-4">Dibuat</th>
            <th className="px-5 py-4 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {portfolios.map((portfolio) => (
            <tr key={portfolio.id} className="border-b border-border/60 last:border-0">
              <td className="px-5 py-4">
                <img
                  src={portfolio.image_url || "https://placehold.co/64x64"}
                  alt={portfolio.title}
                  className="h-12 w-12 rounded-pixel border-2 border-border object-cover"
                />
              </td>
              <td className="px-5 py-4 text-ink">{portfolio.title}</td>
              <td className="px-5 py-4 text-muted">{formatDate(portfolio.created_at)}</td>
              <td className="px-5 py-4">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(portfolio)}
                    className="mc-btn rounded-pixel bg-surface px-3 py-1.5 font-display text-[9px] text-ink hover:brightness-110"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(portfolio)}
                    className="mc-btn rounded-pixel bg-red-800 px-3 py-1.5 font-display text-[9px] text-ink hover:brightness-110"
                  >
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
