import { html, safeUrl, toRenderer } from "../../core/html.js";
import { buttonTemplate } from "../atoms/button.js";
import { tagTemplate } from "../atoms/tag.js";

/**
 * @typedef {object} CardProps
 * @property {string} [heading]
 * @property {string} [text]
 * @property {string} [imageSrc]
 * @property {string} [imageAlt]
 * @property {string} [buttonLabel] Renders a primary button at the bottom of the card.
 * @property {string} [buttonUrl] Makes the button a link.
 * @property {string} [buttonTarget] Link target, for example `_blank`.
 * @property {{ label: string }[]} [tags]
 */

/**
 * @param {CardProps & { attributes?: import("../../core/html.js").SafeHtml }} props
 *   `attributes` is internal: extra attributes for the root element, used by the card filter.
 */
export const cardTemplate = ({
    heading,
    text,
    imageSrc,
    imageAlt = "",
    buttonLabel,
    buttonUrl,
    buttonTarget,
    tags = [],
    attributes,
}) =>
    html`<div
        class="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background-100 shadow-sm"
        ${attributes}
    >
        ${imageSrc ? html`<img src="${safeUrl(imageSrc)}" alt="${imageAlt}" class="h-48 w-full object-cover" />` : ""}${
            tags.length > 0
                ? html`<div class="flex flex-wrap gap-2 px-5 pt-4">
                      ${tags.map((tag) => tagTemplate({ label: tag.label }))}
                  </div>`
                : ""
        }
        <div class="flex grow flex-col p-5">
            ${heading ? html`<h3>${heading}</h3>` : ""}${
                text ? html`<p class="text-sm leading-relaxed text-foreground-60">${text}</p>` : ""
            }${
                buttonLabel
                    ? html`<div class="mt-auto pt-4">
                          ${buttonTemplate({ label: buttonLabel, size: "medium", primary: true, href: buttonUrl, target: buttonTarget, action: buttonUrl ? null : "card-button" })}
                      </div>`
                    : ""
            }
        </div>
    </div>`;

/** Renders a content card with optional image, tags and button. */
export const renderCard = toRenderer(cardTemplate);
