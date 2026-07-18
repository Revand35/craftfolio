import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AchievementZone from "@/components/quest/AchievementZone";
import { usePortfolios } from "@/hooks/usePortfolios";
import PortfolioCard from "./PortfolioCard";
import PortfolioModal from "./PortfolioModal";

export default function PortfolioGrid() {
  const { portfolios, loading, error } = usePortfolios();
  const [selected, setSelected] = useState(null);

  return (
    <section id="portfolio" className="py-28">
      <AchievementZone id="zone-portfolio" />
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Karya Terpilih"
          title="Proyek yang saya bangun"
          description="Kumpulan karya yang diambil langsung dari database — tambah, ubah, atau hapus lewat dashboard admin."
        />

        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] animate-pulse rounded-pixel border-2 border-border bg-surface"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="panel pixel-border rounded-pixel p-4 text-lg text-red-300">
            {error}
          </p>
        )}

        {!loading && !error && portfolios.length === 0 && (
          <p className="panel pixel-border rounded-pixel p-8 text-center text-lg text-muted">
            Belum ada karya. Tambahkan dari dashboard admin.
          </p>
        )}

        {!loading && !error && portfolios.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolios.map((portfolio, index) => (
              <PortfolioCard
                key={portfolio.id}
                portfolio={portfolio}
                index={index}
                onClick={setSelected}
              />
            ))}
          </div>
        )}
      </Container>

      <PortfolioModal portfolio={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
