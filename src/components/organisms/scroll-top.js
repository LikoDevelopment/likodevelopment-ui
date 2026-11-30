import { attr, html, toRenderer } from "../../core/html.js";
import { icon } from "../../core/icons.js";
import { tw } from "../../core/tw.js";

/**
 * @typedef {object} ScrollTopProps
 * @property {string} [label] Accessible name of the button. Defaults to "Back to top".
 * @property {string} [className] Extra classes for the outer element.
 */

/** @param {ScrollTopProps} props */
export const scrollTopTemplate = ({ label = "Back to top", className }) =>
    html`<liko-scroll-top${attr("class", className)}
        ><button
            type="button"
            data-scroll-top
            aria-label="${label}"
            class="${tw`slide-hover invisible fixed right-6 bottom-6 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-0 bg-foreground-80 text-white opacity-0 shadow-lg transition-[opacity,visibility] duration-300 [--slide-hover-bg:var(--color-accent-60)] data-visible:visible data-visible:opacity-100`}"
        >
            ${icon("arrow-up", { size: 22 })}
        </button></liko-scroll-top
    >`;

/**
 * Renders a fixed "back to top" button in the bottom right corner. It starts out hidden;
 * the client script (`liko-scroll-top`) shows it once the page is scrolled a full viewport.
 */
export const renderScrollTop = toRenderer(scrollTopTemplate);
