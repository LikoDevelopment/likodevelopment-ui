import { html } from "./html.js";

/**
 * Lucide icon paths.
 * @see https://lucide.dev/icons
 */
const ICONS = {
    "arrow-up": ["m5 12 7-7 7 7", "M12 19V5"],
    "chevron-left": ["M15 18l-6-6 6-6"],
    "chevron-right": ["M9 18l6-6-6-6"],
    "rotate-cw": ["M21 2v6h-6", "M21 13a9 9 0 1 1-2.636-6.364L21 9"],
    "rotate-ccw": ["M3 2v6h6", "M3 13a9 9 0 1 0 2.636-6.364L3 9"],
    menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
    x: ["M18 6 6 18", "m6 6 12 12"],
    linkedin: [
        "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4",
        "M2 9h4v12H2V9Z",
        "M6 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
    ],
};

/** @typedef {keyof typeof ICONS} IconName */

/**
 * Renders a decorative SVG icon. Give the surrounding control an accessible name.
 * @param {IconName} name
 * @param {{ size?: number }} [options]
 */
export const icon = (name, { size = 18 } = {}) => {
    const paths = ICONS[name];
    if (!paths) throw new Error(`Unknown icon: ${name}`);
    return html`<svg
        width="${size}"
        height="${size}"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        focusable="false"
    >
        ${paths.map((d) => html`<path d="${d}"></path>`)}
    </svg>`;
};
