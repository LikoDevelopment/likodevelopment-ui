import { attr, html, safeUrl, toRenderer } from "../../core/html.js";
import { icon } from "../../core/icons.js";
import { cx, tw } from "../../core/tw.js";

/**
 * @typedef {object} SiteHeaderNavItem
 * @property {string} href
 * @property {string} label
 * @property {boolean} [current] Marks the item as the current page (`aria-current="page"`).
 */

/**
 * @typedef {object} SiteHeaderProps
 * @property {string} [logoHref] Where the logo links to. Defaults to "/".
 * @property {string} logoSrc
 * @property {string} logoAlt
 * @property {number} [logoWidth]
 * @property {number} [logoHeight]
 * @property {SiteHeaderNavItem[]} [nav]
 * @property {string} [navId] Id of the nav element, referenced by the menu button. Defaults to "site-nav".
 * @property {string} [navLabel] Accessible name of the navigation landmark. Defaults to "Main".
 * @property {string} [menuLabel] Accessible name of the mobile menu button. Defaults to "Menu".
 * @property {string} [className] Extra classes for the outer element.
 */

const LINK = tw`marker-underline block w-fit py-2 text-foreground-100 no-underline [--marker-color:var(--color-background-60)] [--marker-offset:0.5rem] [--marker-text-stroke:0.5px] hover:text-foreground-100 sm:inline-block sm:py-0 sm:[--marker-offset:0px]`;

/** @param {SiteHeaderProps} props */
export const siteHeaderTemplate = ({
    logoHref = "/",
    logoSrc,
    logoAlt,
    logoWidth,
    logoHeight,
    nav = [],
    navId = "site-nav",
    navLabel = "Main",
    menuLabel = "Menu",
    className,
}) =>
    html`<liko-site-header class="${cx(tw`group block`, className)}"
        ><header class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 p-6">
            <a href="${safeUrl(logoHref)}" class="block min-w-0 flex-1 no-underline sm:flex-none"
                ><img
                    src="${safeUrl(logoSrc)}"
                    ${attr("width", logoWidth)}${attr("height", logoHeight)}
                    alt="${logoAlt}"
                    class="block h-auto max-w-full"
            /></a>
            <button
                type="button"
                class="slide-hover shrink-0 cursor-pointer border-0 bg-transparent p-2 text-text [--slide-hover-bg:var(--color-background-80)] sm:hidden"
                aria-expanded="false"
                aria-controls="${navId}"
                aria-label="${menuLabel}"
                data-menu-toggle
            >
                <span class="group-data-open:hidden">${icon("menu", { size: 26 })}</span>
                <span class="hidden group-data-open:inline">${icon("x", { size: 26 })}</span>
            </button>
            <nav
                id="${navId}"
                aria-label="${navLabel}"
                class="${tw`hidden basis-full flex-col gap-1 font-heading text-lg group-data-open:flex sm:flex sm:basis-auto sm:flex-row sm:items-center sm:gap-6`}"
                data-menu
            >
                ${nav.map(
                    (item) =>
                        html`<a
                            href="${safeUrl(item.href)}"
                            class="${LINK}"
                            ${attr("aria-current", item.current ? "page" : undefined)}
                            >${item.label}</a
                        >`,
                )}
            </nav>
        </header></liko-site-header
    >`;

/**
 * Renders the site header: logo, navigation and a menu button that only shows on small
 * screens. Needs the client script (`liko-site-header`) to open and close the mobile menu.
 */
export const renderSiteHeader = toRenderer(siteHeaderTemplate);
