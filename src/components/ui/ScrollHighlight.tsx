import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type ScrollHighlightProps = {
  /** Quantidade de etapas que serão destacadas. */
  count: number;

  /** Distância de scroll em vh para avançar uma etapa. */
  stepVh?: number;

  className?: string;

  children: (activeIndex: number) => ReactNode;
};

export default function ScrollHighlight({
  count,
  stepVh = 60,
  className = "",
  children,
}: ScrollHighlightProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || count <= 0) {
      setActiveIndex(-1);
      return;
    }

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    let animationFrame = 0;
    let previousIndex = -2;

    const update = () => {
      animationFrame = 0;

      // Desativa o efeito em telas menores que md.
      if (!mediaQuery.matches) {
        if (previousIndex !== -1) {
          previousIndex = -1;
          setActiveIndex(-1);
        }

        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Ainda não chegou ao início da seção.
      if (rect.top > 0) {
        if (previousIndex !== -1) {
          previousIndex = -1;
          setActiveIndex(-1);
        }

        return;
      }

      const scrollableHeight = section.offsetHeight - viewportHeight;

      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, -rect.top / scrollableHeight))
          : 0;

      const index = Math.min(count - 1, Math.floor(progress * count));

      if (index !== previousIndex) {
        previousIndex = index;
        setActiveIndex(index);
      }
    };

    const scheduleUpdate = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(update);
    };

    // Calcula o estado inicial.
    update();

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);

    mediaQuery.addEventListener("change", scheduleUpdate);

    return () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }

      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      mediaQuery.removeEventListener("change", scheduleUpdate);
    };
  }, [count]);

  const sectionStyle = {
    "--pin-h": `calc(100vh + ${count * stepVh}vh)`,
  } as CSSProperties;

  return (
    <section
      ref={sectionRef}
      style={sectionStyle}
      className={`md:h-[var(--pin-h)] ${className}`}
    >
      <div className="w-full md:sticky md:top-0 md:flex md:h-screen md:items-center">
        <div className="w-full">{children(activeIndex)}</div>
      </div>
    </section>
  );
}
