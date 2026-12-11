import { useEffect, useState } from "react";

const canObserve = () =>
  typeof window !== "undefined" && "IntersectionObserver" in window;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Returns the id of the section currently in the middle of the viewport. */
export function useScrollSpy(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");
  useEffect(() => {
    setActive(null);
    if (!enabled || !canObserve()) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const sections = key.split(",");
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    // The last section can be too short to reach mid-screen, so mark it
    // active once the page is scrolled to the bottom.
    const onScroll = () => {
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (bottom) setActive(sections[sections.length - 1]);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [key, enabled]);
  return active;
}

/** Fades `.reveal` elements in the first time they scroll into view. */
export function useReveal(routeKey: string) {
  useEffect(() => {
    if (!canObserve() || prefersReducedMotion()) return;
    document.documentElement.classList.add("js-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document
      .querySelectorAll(".reveal:not(.is-visible)")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [routeKey]);
}

/** Feeds the pointer position to the CSS spotlight (desktop pointers only). */
export function useSpotlight() {
  useEffect(() => {
    if (
      typeof window.matchMedia !== "function" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      prefersReducedMotion()
    )
      return;
    const root = document.documentElement;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--spot-x", `${event.clientX}px`);
        root.style.setProperty("--spot-y", `${event.clientY}px`);
        root.classList.add("has-spotlight");
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      root.classList.remove("has-spotlight");
    };
  }, []);
}
