type LenisLike = {
  destroy: () => void;
  raf: (time: number) => void;
  scrollTo: (target: string | HTMLElement | number, options?: Record<string, unknown>) => void;
};

let lenisInstance: LenisLike | null = null;

export function setLenis(instance: LenisLike | null) {
  lenisInstance = instance;
}

const HEADER_OFFSET = -84;

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.2 });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  }

  if (window.history.replaceState) {
    window.history.replaceState(null, "", `#${id}`);
  }
  return true;
}

/** Intercepts every in-page hash link so it scrolls smoothly. */
export function registerHashScrolling() {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
    const anchor = (event.target as HTMLElement | null)?.closest?.("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || !href.startsWith("#") || href === "#") return;
    if (scrollToId(href.slice(1))) event.preventDefault();
  };

  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
