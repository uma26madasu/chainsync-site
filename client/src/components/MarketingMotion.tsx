import { useEffect } from "react";
import { useLocation } from "wouter";
/** Content is visible by default; motion is progressive enhancement only. */
export default function MarketingMotion() {
  const [location] = useLocation();
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const attach = () => {
      observer?.disconnect();
      if (reduce.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(
        entries => {
          for (const e of entries) {
            e.target.classList.toggle("cs-in-view", e.isIntersecting);
          }
        },
        { threshold: 0.12 }
      );
      document
        .querySelectorAll(
          ".cs-home-hero,.cs-schematic,.cs-lifecycle,.cs-section"
        )
        .forEach(el => observer?.observe(el));
    };
    attach();
    const mutations = new MutationObserver(attach);
    mutations.observe(document.getElementById("root")!, {
      childList: true,
      subtree: true,
    });
    reduce.addEventListener("change", attach);
    return () => {
      observer?.disconnect();
      mutations.disconnect();
      reduce.removeEventListener("change", attach);
    };
  }, [location]);
  return null;
}
