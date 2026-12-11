import Sidebar from "@/components/Cms/ui/CMSSidebar";

import {
  CMSChangesProvider,
  useCMSChanges,
} from "@/components/Cms/context/CMSChangesContext";

interface CMSTemplateProps {
  children: React.ReactNode;
}

function CMSContent({ children }: CMSTemplateProps) {
  const { saveChanges, discardChanges, hasActions } = useCMSChanges();

  return (
    <main className="bg-black p-6 md:p-12 min-h-screen">
      <div className="max-w-350 min-h-[calc(100vh-6rem)] rounded-2xl overflow-hidden w-full flex gap-4 mx-auto bg-black">
        {/* Sidebar */}
        <Sidebar />

        {/* Dashboard */}
        <div className="dashboard-scroll flex-1 min-w-0 bg-black overflow-auto">
          {/* Ações globais */}
          <div className="flex justify-end gap-2 font-semibold mb-6">
            <button
              type="button"
              onClick={discardChanges}
              disabled={!hasActions}
              className="bg-black text-white py-2 px-4 rounded-md cursor-pointer hover:bg-neutral-900 border border-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Descartar Alterações
            </button>

            <button
              type="button"
              onClick={saveChanges}
              disabled={!hasActions}
              className="bg-white text-black py-2 px-6 rounded-md cursor-pointer hover:bg-white/80 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Salvar
            </button>
          </div>

          {/* Conteúdo */}
          {children}
        </div>
      </div>
    </main>
  );
}

export default function CMSTemplate({ children }: CMSTemplateProps) {
  return (
    <CMSChangesProvider>
      <CMSContent>{children}</CMSContent>
    </CMSChangesProvider>
  );
}
