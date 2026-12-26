import { attr, html, safeUrl, toRenderer } from "../../core/html.js";
import { icon } from "../../core/icons.js";
import { cx, tw } from "../../core/tw.js";
import { buttonTemplate } from "../atoms/button.js";
import { tagTemplate } from "../atoms/tag.js";

/** @typedef {import("./card.js").CardProps} CardProps */

/**
 * @typedef {object} PostFields
 * @property {string} [date] Publication date as shown to the reader, for example "28 October 2026".
 * @property {string} [dateTime] The same date in machine-readable form, for example `2026-10-28`.
 */

/**
 * The props of a card plus the publication date, so the same data fits a card grid.
 * @typedef {CardProps & PostFields} PostProps
 */

/**
 * @typedef {object} PostTeaserFields
 * @property {boolean} [featured] Large teaser with image, tags and button instead of a compact row.
 */

/** @typedef {PostProps & PostTeaserFields} PostTeaserProps */

/** @param {PostProps} props */
const dateTemplate = ({ date, dateTime }) =>
    date
        ? html`<time
              class="block text-xs font-semibold tracking-wide text-foreground-60 uppercase"
              ${attr("datetime", dateTime)}
              >${date}</time
          >`
        : html``;

/** @param {PostProps} props */
const featuredTemplate = (props) => {
    const { heading, text, imageSrc, imageAlt = "", buttonUrl, buttonTarget, tags = [] } = props;
    // A linked post always gets a labelled button. Without a link there is only one when a label asks for it.
    const buttonLabel = props.buttonLabel || (buttonUrl ? "Read post" : "");
    const title = html`${dateTemplate(props)}${heading ? html`<h3 class="${cx(props.date && "mt-3", tw`mb-0 text-2xl leading-snug lg:text-3xl lg:leading-snug`)}">${heading}</h3>` : ""}`;

    // Without an image the title takes its place, so the teaser never looks like something is missing.
    return html`<article
        class="grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-background-100 shadow-sm lg:grid-cols-2"
    >
        ${
            imageSrc
                ? html`<div class="relative h-56 sm:h-72 lg:h-auto lg:min-h-88">
                      <img
                          src="${safeUrl(imageSrc)}"
                          alt="${imageAlt}"
                          class="absolute inset-0 h-full w-full object-cover"
                      />
                  </div>`
                : html`<div class="flex flex-col justify-center bg-background-80 p-6 lg:p-10">${title}</div>`
        }
        <div class="flex flex-col items-start justify-center gap-5 p-6 lg:p-10">
            ${imageSrc ? html`<div>${title}</div>` : ""}${
                text ? html`<p class="mb-0 text-foreground-60">${text}</p>` : ""
            }${
                tags.length > 0
                    ? html`<div class="flex flex-wrap gap-2">
                          ${tags.map((tag) => tagTemplate({ label: tag.label }))}
                      </div>`
                    : ""
            }${buttonLabel ? buttonTemplate({ label: buttonLabel, primary: true, href: buttonUrl, target: buttonTarget, action: buttonUrl ? null : "card-button" }) : ""}
        </div>
    </article>`;
};

/** @param {PostProps} props */
const rowTemplate = (props) => {
    const { heading, text, buttonUrl, buttonTarget } = props;
    // The link sits on the heading, so a row without one is not clickable.
    const url = heading ? safeUrl(buttonUrl) : undefined;
    const rel = buttonTarget === "_blank" ? "noopener noreferrer" : null;
    // The link covers the whole row, but only the heading is its accessible name.
    const title = url
        ? html`<a
              href="${url}"
              ${attr("target", buttonTarget)}${attr("rel", rel)}
              class="text-text no-underline after:absolute after:inset-0"
              >${heading}</a
          >`
        : heading;

    return html`<article
        class="${cx(tw`flex items-center gap-6 border-b border-border px-6 py-6 lg:px-10`, url && tw`slide-hover [--slide-hover-bg:var(--color-background-80)]`)}"
    >
        <div class="grid min-w-0 flex-1 gap-2 lg:grid-cols-[10rem_1fr] lg:gap-6">
            <div class="max-lg:empty:hidden lg:pt-1.5">${dateTemplate(props)}</div>
            <div>
                ${heading ? html`<h3 class="mb-1">${title}</h3>` : ""}${
                    text ? html`<p class="mb-0 line-clamp-2 text-sm text-foreground-60">${text}</p>` : ""
                }
            </div>
        </div>
        ${url ? html`<span class="shrink-0 text-foreground-60">${icon("chevron-right", { size: 22 })}</span>` : ""}
    </article>`;
};

/** @param {PostTeaserProps} props */
export const postTeaserTemplate = ({ featured = false, ...post }) =>
    featured ? featuredTemplate(post) : rowTemplate(post);

/** Renders a blog post teaser: a compact, fully clickable row, or a large teaser when `featured` is set. */
export const renderPostTeaser = toRenderer(postTeaserTemplate);
