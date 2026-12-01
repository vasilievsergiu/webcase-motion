import { ScrollTrigger, root } from "./core/env";
import { initText } from "./motions/text";
import { initCards } from "./motions/cards";
import { initMedia } from "./motions/media";
import { initSections } from "./motions/sections";
import { initUi, loader, smoothScroll } from "./motions/ui";
import { intro } from "./motions/intro";

export * from "./core/tokens";
export { gsap, ScrollTrigger, SplitText, reduced } from "./core/env";
export * from "./motions/text";
export * from "./motions/cards";
export * from "./motions/media";
export * from "./motions/sections";
export * from "./motions/ui";
export { intro } from "./motions/intro";

export interface MotionOptions {
  /** Scroll lin (Lenis) pe desktop. Implicit: true. */
  smooth?: boolean;
  /** Spațiul lăsat deasupra la linkurile #ancoră (bara fixă). Implicit: 88. */
  anchorOffset?: number;
  /** Recalculează trigger-ele când pagina își schimbă înălțimea (poze încărcate,
   *  secțiuni înalte, pauze sticky). Implicit: true. */
  autoRefresh?: boolean;
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * Trigger-ele se calculează la init. Dacă pagina se lungește după (poze care se
 * încarcă, dive-in, window-merge, pauze sticky), pornesc prea târziu. Urmărim
 * înălțimea paginii și refacem calculul (debounce 150ms). Ignorăm schimbările
 * făcute chiar de refresh, ca să nu intrăm în buclă.
 */
function watchHeight() {
  if (!("ResizeObserver" in window)) return;
  const height = () => document.documentElement.scrollHeight;
  let last = height();
  let busy = false;
  let timer = 0;
  ScrollTrigger.addEventListener("refreshInit", () => {
    busy = true;
  });
  ScrollTrigger.addEventListener("refresh", () => {
    busy = false;
    last = height();
  });
  new ResizeObserver(() => {
    if (busy || Math.abs(height() - last) <= 2) return;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      last = height();
      ScrollTrigger.refresh();
    }, 150);
  }).observe(document.body);
}

/**
 * Pornește tot: citește atributele data-motion / data-intro din pagină.
 * Nu face nimic dacă `html.wm-anim` lipsește (reduced-motion sau fără snippetul
 * din <head>) — atunci pagina rămâne statică și complet vizibilă.
 * Ordinea: fonturi → loader (o dată pe sesiune) → intro → animațiile la scroll.
 */
export async function initMotion(opts: MotionOptions = {}) {
  if (!root.classList.contains("wm-anim")) return;
  root.classList.add("wm-ready");
  try {
    /* Rândurile se calculează corect doar cu fonturile încărcate. */
    await Promise.race([document.fonts?.ready ?? Promise.resolve(), wait(1500)]);
    if (opts.smooth !== false) smoothScroll(opts.anchorOffset);
    initUi();
    await loader();
    intro();
    initText();
    initCards();
    initMedia();
    initSections();
    /* După fonturi și loader, `load` poate să fi trecut deja: atunci refresh acum. */
    if (document.readyState === "complete") ScrollTrigger.refresh();
    else window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    if (opts.autoRefresh !== false) watchHeight();
  } catch (err) {
    /* Orice eroare: pagina rămâne vizibilă, statică. */
    console.error(err);
    root.classList.remove("wm-anim", "wm-loading");
    root.classList.add("wm-intro");
  }
}
