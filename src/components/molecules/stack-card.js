import { attr, html, safeUrl, toRenderer } from "../../core/html.js";

/**
 * @typedef {object} StackCardProps
 * @property {string} [imageSrc] Image filling the card.
 * @property {string} [imageAlt] Alternative text for the image.
 * @property {string} [caption] Text on a blurred bar over the bottom of the image.
 * @property {"portrait" | "landscape"} [orientation] Defaults to `portrait`. Text-only cards are always landscape.
 * @property {string} [text] Renders a text card when no image is set.
 * @property {string} [textTitle] Bold title above `text` on a text card.
 */

/** @param {StackCardProps} props */
export const stackCardTemplate = ({ imageSrc, imageAlt = "", caption, orientation = "portrait", text, textTitle }) => {
    const isTextOnly = Boolean(text) && !imageSrc;
    const ratio = isTextOnly || orientation === "landscape" ? "4 / 3" : "3 / 4";

    const inner = isTextOnly
        ? html`<div
              class="flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-lg bg-background-80 px-8"
          >
              ${textTitle ? html`<p class="text-center text-xl leading-snug font-bold text-text">${textTitle}</p>` : ""}
              <p class="text-center text-lg leading-relaxed text-text">${text}</p>
          </div>`
        : html`<div class="relative h-full w-full overflow-hidden rounded-lg">
              ${imageSrc ? html`<img src="${safeUrl(imageSrc)}" alt="${imageAlt}" class="absolute inset-0 h-full w-full object-cover" draggable="false" />` : ""}${caption ? html`<div class="absolute right-0 bottom-0 left-0 bg-white/60 px-4 py-3 backdrop-blur-sm"><p class="text-sm leading-snug text-text">${caption}</p></div>` : ""}
          </div>`;

    return html`<div
        class="rounded-xl border border-border bg-background-100 p-2 shadow-lg"
        ${attr("style", `aspect-ratio: ${ratio}`)}
    >
        ${inner}
    </div>`;
};

/** Renders an image card with optional caption, or a text card. */
export const renderStackCard = toRenderer(stackCardTemplate);
