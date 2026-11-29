import { attr, html, safeUrl, styles, toRenderer } from "../../core/html.js";
import { cx, tw } from "../../core/tw.js";

/**
 * @typedef {object} ButtonProps
 * @property {string} label Visible text of the button.
 * @property {boolean} [primary] Uses the dark primary style.
 * @property {"small" | "medium" | "large"} [size] Defaults to `medium`.
 * @property {string | null} [backgroundColor] Overrides the background colour.
 * @property {string | null} [href] Renders a link instead of a `<button>`.
 * @property {string | null} [target] Link target, `_blank` adds `rel="noopener noreferrer"`.
 * @property {string | null} [action] Written to `data-action`, so pages can attach click handlers by delegation.
 */

const SIZE_CLASSES = {
    small: tw`px-4 py-2.5 text-xs`,
    medium: tw`px-5 py-[11px] text-sm`,
    large: tw`px-6 py-3 text-base`,
};

/** @param {ButtonProps} props */
export const buttonTemplate = ({ label, primary = false, size = "medium", backgroundColor, href, target, action }) => {
    const className = cx(
        tw`slide-hover inline-block cursor-pointer rounded-3xl border-0 leading-none font-bold no-underline`,
        SIZE_CLASSES[size] || SIZE_CLASSES.medium,
        primary ? tw`bg-foreground-80 text-white` : tw`bg-background-80 text-text`,
    );
    const style = styles({
        "--slide-hover-bg": primary ? "var(--color-foreground-100)" : "var(--color-background-60)",
        "background-color": backgroundColor,
    });
    const url = safeUrl(href);

    const actionAttr = attr("data-action", action);

    if (url) {
        const rel = target === "_blank" ? "noopener noreferrer" : null;
        return html`<a
            href="${url}"
            ${attr("target", target)}${attr("rel", rel)}
            class="${className}"
            style="${style}"
            ${actionAttr}
            >${label}</a
        >`;
    }
    return html`<button type="button" class="${className}" style="${style}" ${actionAttr}>${label}</button>`;
};

/** Renders a button, or a link styled as a button when `href` is set. */
export const renderButton = toRenderer(buttonTemplate);
