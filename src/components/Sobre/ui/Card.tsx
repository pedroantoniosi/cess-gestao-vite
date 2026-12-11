import type { LucideIcon } from "lucide-react";

interface CardProps {
  item: {
    id: number;
    title: string;
    text: string;
    icon: LucideIcon;
  };
}

export default function Card({ item }: CardProps) {
  const Icon = item.icon;

  return (
    <article className="flex flex-col bg-green-800 p-8 rounded-2xl">
      <span className="bg-green-300/80 text-green-700 w-10 h-10 rounded-full flex items-center justify-center mb-4">
        <Icon size={22} />
      </span>

      <h2 className="text-3xl mb-2 text-white font-semibold">{item.title}</h2>

      <p className="text-neutral-100">{item.text}</p>
    </article>
  );
}
