import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Replica o comportamento do Next.js:
 * - ao trocar de página, volta ao topo;
 * - ao navegar para uma âncora (ex.: /#equipe), rola até o elemento.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
