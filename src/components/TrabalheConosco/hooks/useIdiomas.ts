import { buscarIdiomas } from "@/api/idiomasService";
import type { idiomasProps } from "@/types/idiomas";
import { useEffect, useState } from "react";

export function useIdiomas() {
  const [idiomas, setIdiomas] = useState<idiomasProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function carregarIdiomas() {
      try {
        const data = await buscarIdiomas();
        setIdiomas(data);
      } catch {
        setError("Não foi possível carregar os idiomas.");
      } finally {
        setLoading(false);
      }
    }
    carregarIdiomas();
  }, []);

  return { idiomas, loading, error };
}
