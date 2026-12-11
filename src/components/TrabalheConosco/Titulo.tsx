interface TituloProps {
  numero: number
  titulo: string
  subtitulo: string
}

export default function Titulo({ numero, titulo, subtitulo }: TituloProps) {
  return (
    <div className="flex w-full flex-col items-start gap-3 text-left">
      <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-green-800">
        Etapa {numero}
      </span>

      <h2 className="text-2xl font-bold tracking-tight text-black md:text-3xl">
        {titulo}
      </h2>

      <p className="text-base text-gray-700">{subtitulo}</p>

      <div className="h-1 w-20 rounded-full bg-green-700" />
    </div>
  )
}
