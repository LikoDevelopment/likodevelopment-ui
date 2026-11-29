import "../src/styles.css";
// The same client script a real page loads: it only adds behaviour to the rendered markup.
import "../src/client.js";

/** @type { import('@storybook/html-vite').Preview } */
const preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        a11y: {
            test: "error",
            config: {
                rules: [
                    {
                        id: "color-contrast",
                        selector: "*:not(.slide-hover)",
                    },
                ],
            },
        },
    },
};

export default preview;
