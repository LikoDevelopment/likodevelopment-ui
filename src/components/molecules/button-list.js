import { html, toRenderer } from "../../core/html.js";
import { buttonTemplate } from "../atoms/button.js";

/** @typedef {import("../atoms/button.js").ButtonProps} ButtonProps */

/**
 * @typedef {object} ButtonListProps
 * @property {ButtonProps[]} [buttons]
 */

/** @param {ButtonListProps} props */
export const buttonListTemplate = ({ buttons = [] }) =>
    buttons.length === 0
        ? html``
        : html`<div class="flex flex-wrap items-center gap-3">${buttons.map((button) => buttonTemplate(button))}</div>`;

/** Renders a wrapping row of buttons. */
export const renderButtonList = toRenderer(buttonListTemplate);
