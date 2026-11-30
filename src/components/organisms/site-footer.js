import { attr, html, safeUrl, toRenderer } from "../../core/html.js";
import { icon } from "../../core/icons.js";
import { cx, tw } from "../../core/tw.js";

/**
 * @typedef {object} SiteFooterSocial
 * @property {string} label Accessible name of the link (the icon is decorative).
 * @property {string} href
 * @property {import("../../core/icons.js").IconName} icon
 */

/**
 * @typedef {object} SiteFooterProps
 * @property {string} [contactHeading] Heading above the contact details.
 * @property {string} [email] Contact address, rendered as a `mailto:` link.
 * @property {SiteFooterSocial[]} [socials] Social links, shown as icon buttons.
 * @property {string} [copyright] Small print below the contact block.
 * @property {string} [id] Optional id, for example an anchor target.
 * @property {boolean} [animated] Plays the signal wave on the divider once it scrolls into view. Needs the client script (`liko-site-footer`). Off by default.
 * @property {string} [className] Extra classes for the footer element.
 */

const WAVE_WIDTH = 120;
const WAVE_HEIGHT = 24;

const WAVE_POINTS = 19;
const WAVE_FRAMES = 2;
const WAVE_DURATION = 1.5;
const WAVE_LOOP = 0.2;

/** One frame of a short audio burst: sharp spikes swelling in and fading out. Odd frames swap short and tall spikes of the even ones, so the frames differ clearly. */
const waveFrame = (/** @type {number} */ frame) =>
    Array.from({ length: WAVE_POINTS }, (_, i) => {
        const t = i / (WAVE_POINTS - 1);
        const swell = Math.sin(Math.PI * t) ** 1.2;
        const random = Math.abs(Math.sin((i + 1) * 12.9898 + 78.233) * 43758.5453) % 1;
        const height = random < 0.5 ? 0.15 + 0.4 * random : 0.65 + 0.35 * random;
        const variation = frame % 2 ? 1.15 - height : height;
        const y = WAVE_HEIGHT / 2 + (i % 2 ? 1 : -1) * swell * variation * 11;
        return `${i ? "L" : "M"}${(t * WAVE_WIDTH).toFixed(1)} ${y.toFixed(1)}`;
    }).join("");

const WAVE_FRAMES_PATHS = Array.from({ length: WAVE_FRAMES }, (_, frame) => waveFrame(frame));

const signalWave = html`<svg
    class="absolute top-0 left-0 signal-wave h-6 w-[120px] text-foreground-100"
    viewBox="0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="butt"
    stroke-linejoin="miter"
    stroke-miterlimit="8"
>
    <path d="${WAVE_FRAMES_PATHS[0]}">
        <animate
            attributeName="d"
            values="${WAVE_FRAMES_PATHS.join(";")}"
            calcMode="discrete"
            dur="${WAVE_LOOP}s"
            repeatDur="${WAVE_DURATION}s"
            begin="indefinite"
        />
    </path>
</svg>`;

/** @param {SiteFooterProps} props */
export const siteFooterTemplate = ({
    contactHeading,
    email,
    socials = [],
    copyright,
    id,
    animated = false,
    className,
}) => {
    const contact =
        contactHeading || email || socials.length > 0
            ? html`<div class="mb-6">
                  <div aria-hidden="true" data-wave class="@container relative h-6 overflow-hidden">
                      <div class="absolute inset-0 signal">
                          <div class="absolute inset-x-0 top-[11.5px] h-px bg-foreground-20 signal-line"></div>
                          ${animated ? signalWave : ""}
                      </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                      ${contactHeading ? html`<h2 class="m-0 text-lg text-foreground-100">${contactHeading}</h2>` : ""}
                      ${socials.map(
                          (social) =>
                              html`<a
                                  href="${safeUrl(social.href)}"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="${social.label}"
                                  class="text-inherit"
                                  >${icon(social.icon, { size: 24 })}</a
                              >`,
                      )}
                      ${email ? html`<a href="mailto:${email}" class="text-inherit">${email}</a>` : ""}
                  </div>
              </div>`
            : "";
    const footer = html`<footer${attr("id", id)} class="${cx(tw`mx-auto max-w-6xl px-6 pt-6 pb-12 text-sm text-foreground-100`, className)}"
        >${contact}${copyright ? html`<p class="m-0 text-xs text-foreground-80">${copyright}</p>` : ""}</footer
    >`;
    return animated ? html`<liko-site-footer class="block">${footer}</liko-site-footer>` : footer;
};

/**
 * Renders the site footer: contact details and small print. With `animated`, a signal wave
 * runs along the divider once the footer scrolls into view; that needs the client script
 * (`liko-site-footer`), without it the divider stays a plain line. Pure markup otherwise.
 */
export const renderSiteFooter = toRenderer(siteFooterTemplate);
