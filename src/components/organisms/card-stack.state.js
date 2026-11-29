// Shared by the server template and the client element, kept separate so the client bundle stays small.

/** Subtle rotation angles for the stacked look. */
const STACK_ANGLES = [-3, 2.5, -1.5, 3, -2];

/**
 * Inline style of a card for a given active index. Shared by the server markup and the client
 * behaviour, so both always produce the same result.
 * @param {number} index Position of the card in the stack.
 * @param {number} current Index of the active card.
 * @param {number} total Number of cards.
 * @returns {{ transform: string, opacity: string, "z-index": string, "pointer-events": string }}
 */
export const stackItemState = (index, current, total) => {
    const offset = index - current;
    if (offset < 0) {
        // Already passed: moved out to the left.
        return { transform: "translateX(-120%) rotate(-8deg)", opacity: "0", "z-index": "0", "pointer-events": "none" };
    }
    if (offset === 0) {
        return { transform: "rotate(0deg) scale(1)", opacity: "1", "z-index": String(total), "pointer-events": "auto" };
    }
    if (offset <= 3) {
        // Stacked behind: slightly rotated and scaled down.
        const angle = STACK_ANGLES[(index - 1 + STACK_ANGLES.length) % STACK_ANGLES.length];
        const scale = 1 - offset * 0.03;
        return {
            transform: `rotate(${angle}deg) scale(${scale}) translateY(${offset * 6}px)`,
            opacity: String(1 - offset * 0.15),
            "z-index": String(total - offset),
            "pointer-events": "none",
        };
    }
    return { transform: "scale(0.85)", opacity: "0", "z-index": "0", "pointer-events": "none" };
};
