import type { idiomasProps } from "@/types/idiomas";

const API_URL = import.meta.env.VITE_API_URL;

export async function buscarIdiomas(): Promise<idiomasProps[]> {
  if (!API_URL) {
    throw new Error("URL da API não configurada.");
  }

  const response = await fetch(`${API_URL}/idiomas`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Erro ao buscar idiomas.");
  }

  return response.json();
}
