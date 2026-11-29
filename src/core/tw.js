/**
 * Template literal tag for Tailwind classes.
 * It only joins the strings, but lets prettier-plugin-tailwindcss find and sort the classes.
 * @param {TemplateStringsArray} strings
 * @param {...(string | false | null | undefined)} values
 * @returns {string}
 */
export const tw = (strings, ...values) => strings.reduce((acc, str, i) => acc + str + (values[i] || ""), "");

/**
 * Joins class names, skipping empty values.
 * @param {...(string | false | null | undefined)} classes
 * @returns {string}
 */
export const cx = (...classes) => classes.filter(Boolean).join(" ");
