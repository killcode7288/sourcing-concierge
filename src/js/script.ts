/**
 * The Sourcing Concierge (TSC) — interactions
 * Small, focused behaviours only: sticky header shadow,
 * smooth in-page scrolling, and a gentle scroll-reveal effect.
 */

export function initHeaderScrollEffect(): () => void {
  const header = document.querySelector<HTMLElement>("[data-tsc-header]");
  if (!header) return () => {};

  const onScroll = () => {
    if (window.scrollY > 12) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

export function initSmoothAnchorScroll(): () => void {
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
  );

  const handler = (e: Event) => {
    const link = e.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const headerOffset = 82;
    const top =
      target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  links.forEach((link) => link.addEventListener("click", handler));
  return () => links.forEach((link) => link.removeEventListener("click", handler));
}

export function initScrollReveal(): () => void {
  const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
  if (!("IntersectionObserver" in window) || items.length === 0) {
    items.forEach((item) => item.classList.add("in-view"));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((item) => observer.observe(item));
  return () => observer.disconnect();
}
