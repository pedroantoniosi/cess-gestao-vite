import { Link } from "react-router";

import { ROUTES } from "@/routes/paths";
import MainTemplate from "@/components/MainTemplate/MainTemplate";

export default function NotFoundPage() {
  return (
    <MainTemplate>
      <section className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
        <h1 className="text-4xl font-bold text-green-950">Página não encontrada</h1>
        <p className="text-gray-600">O endereço que você acessou não existe.</p>
        <Link to={ROUTES.home} className="rounded-lg bg-green-700 px-4 py-2 font-semibold text-white hover:bg-green-800">
          Voltar para o início
        </Link>
      </section>
    </MainTemplate>
  );
}
