import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  origin?: "top" | "right" | "bottom" | "left";
  distance?: string;
  mobileDistance?: string;
  duration?: number;
  delay?: number;
  reset?: boolean;
}

interface ScrollRevealInstance {
  reveal: (
    element: HTMLElement,
    options: {
      origin: "top" | "right" | "bottom" | "left";
      distance: string;
      duration: number;
      delay: number;
      reset: boolean;
      opacity: number;
      easing: string;
      cleanup: boolean;
    },
  ) => unknown;
  clean: (element: HTMLElement) => unknown;
}

export default function ScrollRevealComponent({
  children,
  className = "",
  origin = "bottom",
  distance = "40px",
  mobileDistance = "20px",
  duration = 800,
  delay = 0,
  reset = false,
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    let cancelled = false;
    let scrollRevealInstance: ScrollRevealInstance | null = null;

    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const initialize = () => {
      if (!scrollRevealInstance || cancelled) return;

      scrollRevealInstance.clean(element);

      if (reducedMotionQuery.matches) return;

      scrollRevealInstance.reveal(element, {
        origin,
        distance: mobileQuery.matches ? mobileDistance : distance,
        duration,
        delay,
        reset,
        opacity: 0,
        easing: "ease-out",
        cleanup: true,
      });
    };

    async function initializeScrollReveal() {
      try {
        const scrollRevealModule = await import("scrollreveal");

        if (cancelled) return;

        scrollRevealInstance =
          scrollRevealModule.default() as ScrollRevealInstance;

        initialize();

        mobileQuery.addEventListener("change", initialize);
        reducedMotionQuery.addEventListener("change", initialize);
      } catch (error) {
        console.error("Erro ao inicializar ScrollReveal:", error);
      }
    }

    void initializeScrollReveal();

    return () => {
      cancelled = true;

      mobileQuery.removeEventListener("change", initialize);
      reducedMotionQuery.removeEventListener("change", initialize);

      if (scrollRevealInstance) {
        scrollRevealInstance.clean(element);
      }
    };
  }, [origin, distance, mobileDistance, duration, delay, reset]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}
