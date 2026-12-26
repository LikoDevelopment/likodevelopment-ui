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
                    // Off by default in axe, but part of WCAG 2.2 AA and of the Lighthouse audit.
                    { id: "target-size", enabled: true },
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
