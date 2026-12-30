import { useEffect, useRef } from 'react';

/**
 * The admin forms open in the page flow, far above the card whose Edit button was pressed (several screens on a phone),
 * so pressing Edit looked like nothing happened and keyboard focus stayed behind.
 */
export function useRevealForm(key) {
    const ref = useRef(null);
    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        node.scrollIntoView({ block: 'start' });
        node.querySelector('input, textarea, select')?.focus({ preventScroll: true });
    }, [key]);
    return ref;
}
