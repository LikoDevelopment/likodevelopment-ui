import { define, LikoElement } from "../../core/element.js";

/**
 * Client behaviour for `renderScrollTop()`: shows the button once the user has scrolled
 * a full viewport (so it never appears on pages that are too short or at the top), and
 * scrolls back to the top on click.
 *
 * @fires scroll-top
 */
export class LikoScrollTop extends LikoElement {
    get button() {
        return /** @type {HTMLButtonElement | null} */ (this.querySelector("[data-scroll-top]"));
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        const sync = () => this.button?.toggleAttribute("data-visible", window.scrollY > window.innerHeight);
        // Defer the first sync, so connecting never rewrites the server markup.
        requestAnimationFrame(sync);
        window.addEventListener("scroll", sync, { signal, passive: true });
        window.addEventListener("resize", sync, { signal });
        this.button?.addEventListener(
            "click",
            () => {
                const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
                window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
                this.emit("scroll-top", {});
            },
            { signal },
        );
    }
}

define("liko-scroll-top", LikoScrollTop);
