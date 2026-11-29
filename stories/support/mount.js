/**
 * Story helper: turns rendered HTML into a DOM node and wires Storybook actions to its events.
 * Real pages do the same with their own listeners; the markup is identical.
 *
 * @param {string} markup Output of a render function.
 * @param {Record<string, ((event: Event) => void) | undefined>} [listeners]
 *   Event type -> handler. Use `"click:<action>"` to listen for clicks on `[data-action="<action>"]`.
 * @returns {HTMLElement}
 */
export const mount = (markup, listeners = {}) => {
    const root = document.createElement("div");
    root.innerHTML = markup;
    for (const [key, handler] of Object.entries(listeners)) {
        if (!handler) continue;
        const [type, action] = key.split(":");
        root.addEventListener(type, (event) => {
            if (!action) return handler(event);
            const target = /** @type {Element} */ (event.target);
            if (target.closest(`[data-action="${action}"]`)) handler(event);
        });
    }
    return root;
};
