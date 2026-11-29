/** @type { import('@storybook/html-vite').StorybookConfig } */
const config = {
    stories: ["../stories/**/*.stories.js"],
    addons: ["@chromatic-com/storybook", "@storybook/addon-vitest", "@storybook/addon-a11y", "@storybook/addon-docs"],
    framework: "@storybook/html-vite",
};

export default config;
