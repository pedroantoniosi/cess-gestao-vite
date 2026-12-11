import { ArrowUpRight, FileText } from "lucide-react";
import type { Pesquisa } from "../PesquisaData";

interface CardProps {
  item: Pesquisa;
}

export default function Card({ item }: CardProps) {
  const { titulo, descricao, categoria, ano } = item;

  return (
    <article
      className="group flex h-full flex-col rounded-3xl
        border border-zinc-200 bg-white p-4
        shadow-sm transition-all duration-300
        hover:-translate-y-0.5  hover:border-green-200 hover:shadow-xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex size-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
          <FileText size={22} />
        </div>

        <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800">
          {categoria}
        </span>
      </div>

      <div className="flex flex-1 flex-col">
        <h2 className="text-lg font-bold tracking-tight text-zinc-900 group-hover:text-green-800 line-clamp-3 ">
          {titulo}
        </h2>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 line-clamp-2 ">
          {descricao}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
          <span className="text-xs font-medium text-zinc-500">
            Publicação: {ano}
          </span>

          <a
            href={item.url}
            target="_blank"
            className="flex items-center gap-1 text-sm font-semibold 
            text-green-700 outline-none border-none hover:underline"
          >
            Ler Pesquisa
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
