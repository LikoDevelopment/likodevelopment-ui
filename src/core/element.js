/**
 * Base class for the client-side behaviour of a component.
 *
 * The markup is always rendered on the server (or by the same render function in the browser).
 * An element never rebuilds that markup. It only attaches behaviour to it when it is connected
 * and removes all listeners again when it is disconnected.
 *
 * Browser only: import this from `*.element.js` files, never from render functions.
 */
export class LikoElement extends HTMLElement {
    /** @type {AbortController | undefined} */
    #abort;

    connectedCallback() {
        this.#abort?.abort();
        this.#abort = new AbortController();
        this.setup(this.#abort.signal);
    }

    disconnectedCallback() {
        this.#abort?.abort();
        this.#abort = undefined;
    }

    /**
     * Attach event listeners here. Pass `signal` to every `addEventListener` call.
     * @param {AbortSignal} _signal
     */
    // eslint-disable-next-line no-unused-vars
    setup(_signal) {}

    /**
     * Dispatches a bubbling custom event.
     * @param {string} type
     * @param {unknown} [detail]
     */
    emit(type, detail) {
        this.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
    }
}

/**
 * Registers a custom element once, so importing a module twice is harmless.
 * @param {string} tag
 * @param {CustomElementConstructor} constructor
 */
export const define = (tag, constructor) => {
    if (!customElements.get(tag)) customElements.define(tag, constructor);
};
