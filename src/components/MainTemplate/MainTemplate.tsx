// RECONSTRUÍDO: este arquivo estava vazio/corrompido no RAR enviado.
// Revise o layout em relação à versão original.
import type { ReactNode } from "react";

import Footer from "@/components/ui/Footer";
import Navbar from "@/components/ui/Navbar";

interface MainTemplateProps {
  children: ReactNode;
}

export default function MainTemplate({ children }: MainTemplateProps) {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col pt-16 min-h-svh">{children}</main>
      <Footer />
    </>
  );
}
