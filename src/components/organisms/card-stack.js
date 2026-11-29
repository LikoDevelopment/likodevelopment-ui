import { attr, html, styles, toRenderer } from "../../core/html.js";
import { icon } from "../../core/icons.js";
import { tw } from "../../core/tw.js";
import { stackCardTemplate } from "../molecules/stack-card.js";
import { stackItemState } from "./card-stack.state.js";

/** @typedef {import("../molecules/stack-card.js").StackCardProps} StackCardProps */

/**
 * @typedef {object} CardStackProps
 * @property {Omit<StackCardProps, "orientation">[]} [cards]
 * @property {"portrait" | "landscape"} [orientation] Defaults to `portrait`.
 */

const NAV_BUTTON = tw`slide-hover flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-border bg-background-100 p-0 text-foreground-80 shadow-sm [--slide-hover-bg:var(--color-background-60)] disabled:cursor-default disabled:opacity-35`;
const DOT = tw`h-2 w-2 cursor-pointer rounded-full border-0 bg-border p-0 transition-colors aria-[current=true]:h-2.5 aria-[current=true]:w-2.5 aria-[current=true]:bg-foreground-80`;

/** @param {CardStackProps} props */
export const cardStackTemplate = ({ cards = [], orientation = "portrait" }) => {
    if (cards.length === 0) return html``;
    const total = cards.length;
    const landscape = orientation === "landscape";
    const containerStyle = styles({
        "max-width": landscape ? "min(100%, 800px)" : "min(100%, 360px)",
        "aspect-ratio": landscape ? "4 / 3" : "3 / 4",
    });

    const items = cards.map(
        (card, index) =>
            html`<div
                class="absolute inset-0 origin-bottom transition-[transform,opacity] duration-400 ease-[ease] will-change-[transform,opacity]"
                style="${styles(stackItemState(index, 0, total))}"
                data-stack-item${attr("inert", index !== 0)}
            >
                ${stackCardTemplate({ ...card, orientation })}
            </div>`,
    );
    const dots = cards.map(
        (_, index) =>
            html`<button
                type="button"
                class="${DOT}"
                aria-label="Go to card ${index + 1}"
                aria-current="${index === 0 ? "true" : "false"}"
                data-stack-dot="${index}"
            ></button>`,
    );

    return html`<liko-card-stack class="block" data-orientation="${orientation}"
        ><div class="flex flex-col items-center gap-6">
            <div class="relative w-full touch-pan-y select-none" style="${containerStyle}" data-stack>${items}</div>
            <div class="flex items-center gap-4">
                <button type="button" class="${NAV_BUTTON}" aria-label="Previous card" data-stack-prev disabled>
                    ${icon("chevron-left")}
                </button>
                <div class="flex items-center gap-1.5">${dots}</div>
                <button
                    type="button"
                    class="${NAV_BUTTON}"
                    aria-label="Next card"
                    data-stack-next${attr("disabled", total === 1)}
                >
                    ${icon("chevron-right")}
                </button>
            </div>
        </div></liko-card-stack
    >`;
};

/** Renders a swipeable stack of image or text cards with previous/next and dot navigation. */
export const renderCardStack = toRenderer(cardStackTemplate);
