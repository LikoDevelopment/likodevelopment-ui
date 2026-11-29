/**
 * Tiny, dependency-free HTML templating for server-side rendering.
 *
 * Every value interpolated into an `html` template is escaped, unless it is
 * already trusted markup (a `SafeHtml` instance from another `html` template
 * or from `raw()`). This keeps all components XSS-safe by default.
 *
 * This module must stay free of browser globals so it runs in Node, Deno,
 * Bun, edge runtimes and the browser alike.
 */

/** Trusted HTML markup. Created only by `html` and `raw`. */
export class SafeHtml {
    /** @param {string} value */
    constructor(value) {
        /** @readonly */
        this.value = value;
    }

    toString() {
        return this.value;
    }
}

/**
 * Anything that can be interpolated into an `html` template.
 * `null`, `undefined`, `false` and `true` render nothing.
 * @typedef {SafeHtml | string | number | boolean | null | undefined} HtmlPrimitive
 * @typedef {HtmlPrimitive | HtmlPrimitive[] | HtmlPrimitive[][]} HtmlValue
 */

/** @type {Record<string, string>} */
const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/**
 * Escapes text for use in HTML content and quoted attribute values.
 * @param {unknown} value
 * @returns {string}
 */
export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);

/**
 * @param {HtmlValue} value
 * @returns {string}
 */
const toHtml = (value) => {
    if (value === null || value === undefined || typeof value === "boolean") return "";
    if (value instanceof SafeHtml) return value.value;
    if (Array.isArray(value)) return value.map(toHtml).join("");
    return escapeHtml(value);
};

/**
 * Tagged template that escapes every interpolated value.
 * @param {TemplateStringsArray} strings
 * @param {...HtmlValue} values
 * @returns {SafeHtml}
 */
export const html = (strings, ...values) => {
    let out = strings[0];
    for (let i = 0; i < values.length; i++) {
        out += toHtml(values[i]) + strings[i + 1];
    }
    return new SafeHtml(out);
};

/**
 * Marks a string as trusted HTML. Only use it for markup you control.
 * @param {string} markup
 * @returns {SafeHtml}
 */
export const raw = (markup) => new SafeHtml(markup);

/**
 * Renders an optional attribute, with a leading space.
 * `undefined`, `null` and `false` omit the attribute, `true` renders it without a value.
 * @param {string} name
 * @param {string | number | boolean | null | undefined} value
 * @returns {SafeHtml}
 */
export const attr = (name, value) => {
    if (value === undefined || value === null || value === false) return raw("");
    if (value === true) return raw(` ${name}`);
    return raw(` ${name}="${escapeHtml(value)}"`);
};

/**
 * Serialises an object of CSS declarations into a `style` attribute value.
 * Keys are written as-is, so use CSS property names (`background-color`, `--custom-prop`).
 * Empty values are skipped.
 * @param {Record<string, string | number | null | undefined | false>} declarations
 * @returns {string}
 */
export const styles = (declarations) =>
    Object.entries(declarations)
        .filter(([, value]) => value !== undefined && value !== null && value !== false && value !== "")
        .map(([property, value]) => `${property}: ${value}`)
        .join("; ");

const UNSAFE_URL = /^\s*(javascript|vbscript|data):/i;

/**
 * Neutralises URLs with script-capable schemes. Relative, http(s), mailto and tel URLs pass through.
 * @param {string | null | undefined} url
 * @returns {string | undefined}
 */
export const safeUrl = (url) => {
    if (url === undefined || url === null || url === "") return undefined;
    return UNSAFE_URL.test(url) ? "#" : url;
};

/**
 * Turns a template function into a public render function that returns a plain string,
 * which every framework, SSG or server can write straight into a page.
 * @template P
 * @param {(props: P) => SafeHtml} template
 * @returns {(props: P) => string}
 */
export const toRenderer = (template) => (props) => template(props).toString();
