import { useEffect, useState, useCallback } from "react";
import { getPortfolios } from "@/services/portfolioService";

export function usePortfolios() {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPortfolios();
      setPortfolios(data);
    } catch (err) {
      setError(err.message ?? "Gagal memuat data portofolio.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { portfolios, loading, error, refetch };
}
