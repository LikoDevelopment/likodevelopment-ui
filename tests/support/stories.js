/**
 * Collects every story together with the render function it is built from
 * (`parameters.liko.render`) and its merged args, so tests can call the render
 * functions with exactly the data Storybook shows.
 */
const modules = import.meta.glob("../../stories/**/*.stories.js", { eager: true });

/** @typedef {{ id: string, render: (args: any) => string, args: Record<string, any> }} StoryCase */

/** @returns {StoryCase[]} */
export const storyCases = () =>
    Object.values(modules).flatMap((/** @type {any} */ module) => {
        const meta = module.default;
        const render = meta.parameters?.liko?.render;
        if (!render) throw new Error(`Story "${meta.title}" is missing parameters.liko.render`);
        return Object.entries(module)
            .filter(([name]) => name !== "default")
            .map(([name, story]) => {
                // Storybook actions (on*) only wire DOM events in stories, render functions ignore them.
                const args = Object.fromEntries(
                    Object.entries({ ...meta.args, ...story.args }).filter(([key]) => !/^on[A-Z]/.test(key)),
                );
                return { id: `${meta.title}/${name}`, render, args };
            });
    });
