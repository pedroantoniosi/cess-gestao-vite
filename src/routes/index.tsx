import { Route, Routes } from "react-router";

import CmsTimePage from "@/pages/CmsTimePage";
import ContatoPage from "@/pages/ContatoPage";
import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";
import PesquisasPage from "@/pages/PesquisasPage";
import ProjetosPage from "@/pages/ProjetosPage";
import SobrePage from "@/pages/SobrePage";
import TimePage from "@/pages/TimePage";
import TrabalheConoscoPage from "@/pages/TrabalheConoscoPage";

import { ROUTES } from "./paths";

/**
 * Definição manual de todas as rotas da aplicação.
 * Para criar uma nova página: 1) adicione o caminho em paths.ts,
 * 2) crie o componente em src/pages e 3) registre o <Route> abaixo.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.home} element={<HomePage />} />
      <Route path={ROUTES.sobre} element={<SobrePage />} />
      <Route path={ROUTES.projetos} element={<ProjetosPage />} />
      {/* Página de detalhe de projeto ainda não existe no projeto de origem */}
      <Route path="/projetos/:slug" element={<NotFoundPage />} />
      <Route path={ROUTES.pesquisas} element={<PesquisasPage />} />
      <Route path={ROUTES.time} element={<TimePage />} />
      <Route path={ROUTES.contato} element={<ContatoPage />} />
      <Route path={ROUTES.trabalheConosco} element={<TrabalheConoscoPage />} />
      <Route path={ROUTES.cms.time} element={<CmsTimePage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
