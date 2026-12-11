import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";

interface CardProps {
  id: number;
  nome: string;
  ocupacao: string;
  categoria: string;
  lattes: string;
  image: string;
}

export default function Card({
  nome,
  ocupacao,
  categoria,
  lattes,
  image,
}: CardProps) {
  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-3xl
        border border-zinc-200/80 bg-white p-3
        shadow-sm transition-all duration-300
        hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
    >
      {/* Imagem e categoria */}
      <div className="relative overflow-hidden rounded-2xl bg-zinc-100">
        <img
          src={image}
          alt={`Foto de ${nome}`}
          loading="lazy"
          className="h-72 w-full object-cover object-top
            transition-transform duration-500
            group-hover:scale-105"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t
          from-black/35 via-transparent to-black/10"
        />

        {/* Categoria */}
        <span
          className="absolute left-3 top-3 rounded-full
          border border-white/50 bg-white/90 px-3 py-1.5
          text-xs font-semibold text-green-900 shadow-sm
          backdrop-blur-md"
        >
          {categoria}
        </span>

        {/* Link externo */}
        <a
          href={lattes}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Acessar perfil ou portfólio"
          className="absolute right-3 top-3 flex size-10
    items-center justify-center rounded-full
    border border-white/40 bg-white/90 text-zinc-600
    shadow-sm backdrop-blur-md transition-all
    hover:scale-110 hover:text-green-700
    focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-green-600"
        >
          <ExternalLink size={19} />
        </a>
      </div>

      {/* Informações */}
      <div className="flex flex-1 flex-col gap-3 p-3">
        <div className="flex-1">
          <h2
            className="text-lg font-bold leading-snug
            tracking-tight text-zinc-900
            transition-colors group-hover:text-green-800"
          >
            {nome}
          </h2>

          <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
            {ocupacao}
          </p>
        </div>

        {/* Identificação */}
        <div
          className="flex items-center gap-2 border-t
          border-zinc-100 pt-3 text-xs text-zinc-500"
        >
          <FileText size={15} className="shrink-0 text-green-700" />
          <span>Perfil acadêmico</span>
        </div>

        {/* Acesso ao Lattes */}
        <a
          href={lattes || undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver currículo Lattes de ${nome}`}
          onClick={(event) => {
            if (!lattes) event.preventDefault();
          }}
          className={`flex min-h-11 w-full items-center
            justify-center gap-2 rounded-xl px-4 py-3
            text-sm font-semibold transition-all duration-200
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-green-600 focus-visible:ring-offset-2
            ${
              lattes
                ? "bg-green-700 text-white hover:bg-green-800"
                : "cursor-not-allowed bg-zinc-200 text-zinc-500"
            }`}
        >
          <span>Ver currículo Lattes</span>
          <ArrowUpRight size={17} />
        </a>
      </div>
    </article>
  );
}
