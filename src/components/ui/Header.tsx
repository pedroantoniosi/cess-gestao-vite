interface PageHeaderProps {
    categoria: string;
    titulo: string;
    subtitulo: string;
}

export default function PageHeader({
    categoria,
    titulo,
    subtitulo,
}: PageHeaderProps){
    return(
        <header className="flex w-full flex-col items-center gap-3 px-6 py-8 text-center">
            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-green-800">
                {categoria}
            </span>

            <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-green-950 md:text-4xl">
                {titulo}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-green-800">
                {subtitulo}
            </p>
        </header>
    );
}