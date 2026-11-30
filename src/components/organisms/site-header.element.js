import { define, LikoElement } from "../../core/element.js";

/**
 * Client behaviour for `renderSiteHeader()`: opens and closes the navigation on small
 * screens and gives the hover marker of each link a random tilt. The open state lives in
 * `data-open` on the element, so the server-rendered markup needs no classes toggled by
 * JavaScript.
 *
 * @fires menu-toggle - `detail: { open: boolean }`
 */
export class LikoSiteHeader extends LikoElement {
    get button() {
        return /** @type {HTMLButtonElement | null} */ (this.querySelector("[data-menu-toggle]"));
    }

    get menu() {
        return /** @type {HTMLElement | null} */ (this.querySelector("[data-menu]"));
    }

    get open() {
        return this.hasAttribute("data-open");
    }

    set open(value) {
        if (this.open === value) return;
        this.toggleAttribute("data-open", value);
        this.button?.setAttribute("aria-expanded", String(value));
        this.emit("menu-toggle", { open: value });
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        this.button?.addEventListener("click", () => (this.open = !this.open), { signal });

        // Escape closes the menu and returns focus to the toggle.
        this.addEventListener(
            "keydown",
            (event) => {
                if (event.key !== "Escape" || !this.open) return;
                this.open = false;
                this.button?.focus();
            },
            { signal },
        );

        // Navigating with the menu open closes it (important for anchor links).
        this.menu?.addEventListener(
            "click",
            (event) => {
                const target = /** @type {Element} */ (event.target);
                if (target.closest("a")) this.open = false;
            },
            { signal },
        );

        // Every hover or focus tilts the marker underline a little differently.
        const tilt = (/** @type {Event} */ event) => {
            const link = /** @type {Element} */ (event.target).closest("a");
            const from = /** @type {Node | null} */ (/** @type {MouseEvent} */ (event).relatedTarget);
            if (!link || link.contains(from)) return;
            link.style.setProperty("--marker-rotate", `${(Math.random() * 16 - 8).toFixed(1)}deg`);
        };
        this.menu?.addEventListener("pointerover", tilt, { signal });
        this.menu?.addEventListener("focusin", tilt, { signal });

        // The menu stays closed once the desktop layout takes over (`sm` = 40rem).
        matchMedia("(min-width: 40rem)").addEventListener(
            "change",
            (event) => {
                if (event.matches) this.open = false;
            },
            { signal },
        );
    }
}

define("liko-site-header", LikoSiteHeader);
