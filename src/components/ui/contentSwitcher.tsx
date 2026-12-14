import type { ContentSwitcherProps } from "@/types/ContentSwitcher";
import { useState } from "react";

export default function ContentSwitcher({
  items,
  defaultActive,
}: ContentSwitcherProps) {
  const [activeItem, setActiveItem] = useState(defaultActive ?? items[0]?.id);

  const selectedItem = items.find((item) => item.id === activeItem);

  if (!items.length) return null;

  return (
    <div className="grid items-start gap-8 md:grid-cols-2 ">
      {/* Conteúdo */}
      <div className="min-w-0">{selectedItem?.content}</div>

      {/* Botões */}
      <nav className="flex flex-col gap-2 justify-self-end">
        {items.map((item) => {
          const isActive = activeItem === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item.id)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-lg px-4 py-3 border text-left transition-colors font-semibold ${
                isActive
                  ? " border-green-900 text-green-900 "
                  : "bg-green-900 hover:bg-neutral-200 text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
