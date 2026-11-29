import { html, toRenderer } from "../../core/html.js";

/**
 * @typedef {object} MetaListProps
 * @property {{ label: string, value: string }[]} [items]
 */

/** @param {MetaListProps} props */
export const metaListTemplate = ({ items = [] }) =>
    html`<dl class="flex flex-col gap-4">
        ${items.map(
            (item) =>
                html`<div class="border-b border-border pb-4 last:border-b-0">
                    <dt class="text-xs font-semibold tracking-wide text-foreground-40 uppercase">${item.label}</dt>
                    <dd class="mt-1 text-sm leading-snug text-text">${item.value}</dd>
                </div>`,
        )}
    </dl>`;

/** Renders a definition list of label/value pairs, for example project facts. */
export const renderMetaList = toRenderer(metaListTemplate);
