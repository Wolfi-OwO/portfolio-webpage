// Flips light and dark as one cross-fade of the whole page. Left to the per-element colour
// transitions, the homepage started 1,746 of them at once and froze for up to 900ms.
export function setDark(isDark) {
    const root = document.documentElement;
    if (root.classList.contains('dark') === isDark) return;

    const flip = () => root.classList.toggle('dark', isDark);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || still) flip();
    else document.startViewTransition(flip);
}
