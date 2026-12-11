import { Link } from "react-router";
import { ROUTES } from "@/routes/paths";

export interface Project {
  id: number;
  title: string;
  description: string;
  categoria: string;
  year: number;
  image: string;
  slug: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function Card({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col rounded-3xl bg-white p-3 shadow-sm ring-1 ring-neutral-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Imagem com badge sobreposto */}
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-neutral-100">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col px-2 pb-3 pt-4">
        <div className="flex justify-between gap-4 text-xs text-neutral-500">
          <span>{project.categoria}</span>
          <span className="flex items-center gap-2 ">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            {project.year}
          </span>
        </div>

        <h2 className="mt-4 text-lg font-bold leading-snug text-neutral-900 transition-colors group-hover:text-emerald-800 line-clamp-3 ">
          {project.title}
        </h2>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">
          {project.description}
        </p>
      </div>

      {/* Card inteiro clicável */}
      <Link
        to={ROUTES.projetoDetalhe(project.slug)}
        aria-label={`Ver detalhes de ${project.title}`}
        className="absolute inset-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
      />
    </article>
  );
}
