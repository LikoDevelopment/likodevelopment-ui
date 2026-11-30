import { define, LikoElement } from "../../core/element.js";

/**
 * Client behaviour for `renderSiteFooter()`: marks the element with `data-played` the first
 * time the divider scrolls into view, which starts the wave animation in CSS. It only plays
 * once per page load, moving the element does not replay it.
 */
export class LikoSiteFooter extends LikoElement {
    /** @param {AbortSignal} signal */
    setup(signal) {
        const wave = this.querySelector("[data-wave]");
        if (!wave || this.hasAttribute("data-played")) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                this.setAttribute("data-played", "");
                // The spikes keep changing while the wave travels (SMIL, so it works in every browser).
                /** @type {SVGAnimationElement | null} */ (this.querySelector("animate"))?.beginElement();
                observer.disconnect();
            },
            { threshold: 1 },
        );
        observer.observe(wave);
        signal.addEventListener("abort", () => observer.disconnect());
    }
}

define("liko-site-footer", LikoSiteFooter);
