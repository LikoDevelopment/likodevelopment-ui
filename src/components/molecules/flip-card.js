import { attr, html, toRenderer } from "../../core/html.js";
import { icon } from "../../core/icons.js";
import { cx, tw } from "../../core/tw.js";

/**
 * @typedef {object} FlipCardProps
 * @property {string} heading Shown on the front.
 * @property {string} text Shown on the back.
 * @property {boolean} [flipped] Starts with the back side visible.
 * @property {string} [className] Extra classes for `<liko-flip-card>`, for example a height.
 */

const FLIP_BUTTON = tw`slide-hover flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-border bg-background-100 p-0 text-foreground-80 shadow-sm [--slide-hover-bg:var(--color-background-60)]`;

/** @param {FlipCardProps} props */
export const flipCardTemplate = ({ heading, text, flipped = false, className }) =>
    html`<liko-flip-card class="${cx(tw`group block`, className ?? tw`h-full`)}" ${attr("data-flipped", flipped)}
        ><div class="h-full perspective-[800px]">
            <div
                class="relative h-full transition-transform duration-500 ease-in-out transform-3d group-data-flipped:rotate-y-180"
            >
                <div
                    class="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-lg border border-border bg-background-100 px-5 py-6 shadow-sm backface-hidden"
                    data-face="front"
                    ${attr("inert", flipped)}
                >
                    <h3 class="text-center text-xl font-semibold text-text">${heading}</h3>
                    <button type="button" class="${FLIP_BUTTON}" aria-label="Show details" data-flip>
                        ${icon("rotate-cw")}
                    </button>
                </div>
                <div
                    class="absolute inset-0 flex rotate-y-180 flex-col items-center justify-between rounded-lg border border-border bg-background-80 p-4 shadow-sm backface-hidden md:py-5"
                    data-face="back"
                    ${attr("inert", !flipped)}
                >
                    <div class="flex flex-1 items-center overflow-y-auto">
                        <p class="m-0 text-center text-sm leading-relaxed text-text md:text-base">${text}</p>
                    </div>
                    <button type="button" class="${FLIP_BUTTON}" aria-label="Go back" data-flip>
                        ${icon("rotate-ccw")}
                    </button>
                </div>
            </div>
        </div></liko-flip-card
    >`;

/** Renders a card with a heading on the front and text on the back. Needs the client script to flip. */
export const renderFlipCard = toRenderer(flipCardTemplate);
