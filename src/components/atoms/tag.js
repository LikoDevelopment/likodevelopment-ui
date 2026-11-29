import { attr, html, toRenderer } from "../../core/html.js";
import { cx, tw } from "../../core/tw.js";

/**
 * @typedef {object} TagProps
 * @property {string} label Visible text of the tag.
 * @property {boolean} [toggleable] Renders a toggle button (`<liko-tag>`) instead of a static label.
 * @property {boolean} [active] Highlights the tag. For toggleable tags this is the initial pressed state.
 * @property {string} [className] Extra classes for the outer element.
 */

const BASE = tw`inline-block rounded-lg px-3 py-1.5 text-xs leading-none font-semibold`;

/** @param {TagProps} props */
export const tagTemplate = ({ label, toggleable = false, active = false, className }) => {
    if (!toggleable) {
        const mode = active ? tw`bg-foreground-60 text-white` : tw`bg-background-80 text-text`;
        return html`<span class="${cx(BASE, mode, className)}">${label}</span>`;
    }

    // The pressed state lives only in `aria-pressed`, so the client never has to touch classes.
    const toggleClasses = tw`slide-hover cursor-pointer border-0 bg-background-80 text-text select-none [--slide-hover-bg:var(--color-background-60)] aria-pressed:bg-foreground-60 aria-pressed:text-white aria-pressed:[--slide-hover-bg:var(--color-foreground-80)]`;
    return html`<liko-tag${attr("class", className)} data-label="${label}"><button type="button" class="${cx(BASE, toggleClasses)}" aria-pressed="${active ? "true" : "false"}">${label}</button></liko-tag>`;
};

/** Renders a static tag, or a toggle button when `toggleable` is set. */
export const renderTag = toRenderer(tagTemplate);
