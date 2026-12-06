import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { ease } from "./ease";

let lenis: Lenis | null = null;

export function scrollToHash(hash: string) {
  const el = document.querySelector(hash);
  if (!(el instanceof HTMLElement)) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenis && !reduce) {
    lenis.scrollTo(el, { offset: -72, duration: 1.05 });
  } else {
    el.scrollIntoView({ behavior: "auto", block: "start" });
  }
  history.pushState(null, "", hash);
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

export function useMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    if (!reduce && fine) {
      lenis = new Lenis({
        autoRaf: true,
        duration: 1.05,
        easing: ease,
        smoothWheel: true,
      });
    }

    const revealNodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let revealObserver: IntersectionObserver | null = null;
    if (reduce) {
      revealNodes.forEach((node) => node.classList.add("is-in"));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            revealObserver?.unobserve(entry.target);
          });
        },
        { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
      );
      revealNodes.forEach((node) => revealObserver?.observe(node));
    }

    const sections = ["work", "practice", "contact"]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node instanceof HTMLElement);

    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        document.querySelectorAll<HTMLElement>("[data-nav]").forEach((link) => {
          const on = link.dataset.nav === visible.target.id;
          if (on) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] },
    );
    sections.forEach((section) => spy.observe(section));

    return () => {
      lenis?.destroy();
      lenis = null;
      revealObserver?.disconnect();
      spy.disconnect();
    };
  }, []);
}
