import { Link } from "react-router";
import { ROUTES } from "@/routes/paths";
import {
  CalendarDays,
  ChevronRight,
  FileBarChart,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";

const menuItems = [
  {
    title: "Visão Geral",
    href: ROUTES.cms.visaoGeral,
    icon: LayoutDashboard,
  },
  {
    title: "Time",
    href: ROUTES.cms.time,
    icon: Users,
  },
  {
    title: "Projetos",
    href: ROUTES.cms.projetos,
    icon: FolderKanban,
  },

  {
    title: "Reuniões",
    href: ROUTES.cms.reunioes,
    icon: CalendarDays,
  },
  {
    title: "Relatórios",
    href: ROUTES.cms.relatorios,
    icon: FileBarChart,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-full  bg-neutral-950 border-r border-neutral-800 flex flex-col p-4">
      {/* Logo / Identificação */}
      <div className="flex items-center gap-3 px-3 py-4 mb-6">
        <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
          <LayoutDashboard className="text-white" size={22} />
        </div>

        <div>
          <h2 className="text-white font-semibold">CESS/UFF Admin</h2>
          <span className="text-xs text-neutral-500">
            Painel administrativo
          </span>
        </div>
      </div>

      {/* Navegação */}
      <nav className="flex-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 px-3">
          Menu principal
        </span>

        <div className="flex flex-col gap-1 mt-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const active = index === 0;

            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center justify-between px-3 py-3 rounded-xl transition-all group ${
                  active
                    ? "bg-green-600/15 text-green-500 border border-green-600/20"
                    : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={19} />

                  <span className="text-sm font-medium">{item.title}</span>
                </div>

                {active && <ChevronRight size={16} />}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Configurações */}
      <div className="border-t border-neutral-800 pt-4 mt-6">
        <Link
          to={ROUTES.cms.configuracoes}
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-neutral-400 hover:bg-neutral-800 hover:text-white transition-colors"
        >
          <Settings size={19} />
          <span className="text-sm font-medium">Configurações</span>
        </Link>

        <div className="mt-4 px-3">
          <p className="text-xs text-neutral-600">CESS/UFF © 2026</p>
        </div>
      </div>
    </aside>
  );
}
