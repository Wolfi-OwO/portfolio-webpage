import { useEffect } from 'react';
import { FACTORY, applyCustom, injectPalettes } from '../utils/appearance.js';
import '../appearance.css';
import '../tooltip.css';
import '../utils/tooltip.js';

// The site has one look: Cobalt, low contrast, rounded. The palette picker lives in the mockups and prototypes only;
// the app just applies the saved values and follows the light/dark class the layout already toggles.
export default function useSavedLook() {
    useEffect(() => {
        injectPalettes();
        const root = document.documentElement;
        const TOKENS = [
            '--bg',
            '--surface',
            '--surface-2',
            '--text',
            '--muted',
            '--line',
            '--accent',
            '--on-accent',
            '--live',
            '--glass',
        ];
        const sync = () => {
            // Every colour variable changes here: without this each element animates on its own.
            root.classList.add('look-applying');
            requestAnimationFrame(() =>
                requestAnimationFrame(() => root.classList.remove('look-applying')),
            );
            // Drop the colours the head script painted from the cache; they are recomputed below.
            TOKENS.forEach((t) => root.style.removeProperty(t));
            root.dataset.palette = 'cobalt';
            root.dataset.contrast = 'medium';
            root.dataset.theme = root.classList.contains('dark') ? 'dark' : 'light';
            // The background depth was chosen on the dark look; on the light one it only mixes
            // black into the paper and the cards and turns both grey.
            applyCustom(root.dataset.theme === 'light' ? { ...FACTORY, depth: 0 } : FACTORY);
            try {
                const cs = getComputedStyle(root);
                const mode = root.dataset.theme;
                const all = JSON.parse(localStorage.getItem('look.tokens') || '{}');
                all[mode] = Object.fromEntries(
                    TOKENS.map((t) => [t, cs.getPropertyValue(t).trim()]),
                );
                localStorage.setItem('look.tokens', JSON.stringify(all));
            } catch {
                // storage blocked: the page just paints a frame later
            }
        };
        sync();
        // Only a flip of light and dark: sync sets a class itself and would otherwise loop.
        const mo = new MutationObserver(() => {
            const now = root.classList.contains('dark') ? 'dark' : 'light';
            if (now !== root.dataset.theme) sync();
        });
        mo.observe(root, { attributes: true, attributeFilter: ['class'] });
        return () => mo.disconnect();
    }, []);
}
