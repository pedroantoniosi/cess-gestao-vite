interface CardsProps {
  image: string;
  title: string;
  description: string;
  href?: string;
}

export default function Cards({ image, title, description, href }: CardsProps) {
  const content = (
    <article
      className="group grid h-full cursor-pointer overflow-hidden rounded-xl
     bg-red transition-all duration-200  hover:shadow-lg"
    >
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col gap-2 p-4">
        <h2 className="font-semibold text-red-500">{title}</h2>

        <p className="line-clamp-3 text-sm text-zinc-600">{description}</p>
      </div>
    </article>
  );

  if (href) {
    return (
      <a href={href} className="block h-full">
        {content}
      </a>
    );
  }

  return content;
}
