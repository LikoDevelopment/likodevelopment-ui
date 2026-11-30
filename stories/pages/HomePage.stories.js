import { renderHomePage } from "../../src/components/pages/home-page.js";
import { destinationCards, featureFlipCards, portraitStackCards } from "../support/fixtures.js";

export default {
    title: "Pages/HomePage",
    tags: ["autodocs"],
    parameters: { liko: { render: renderHomePage }, layout: "fullscreen" },
    render: (args) => renderHomePage(args),
    argTypes: {
        header: { control: "object" },
        footer: { control: "object" },
        scrollTop: { control: "object" },
        title: { control: "text" },
        subtitle: { control: "text" },
        description: { control: "text" },
        description2: { control: "text" },
        filterLabel: { control: "text" },
        filterHeading: { control: "text" },
        bottomHeading: { control: "text" },
        bottomDescription: { control: "text" },
        stackCards: { control: "object" },
        filterCards: { control: "object" },
        flipCards: { control: "object" },
    },
};

export const Default = {
    args: {
        header: {
            logoSrc: "https://placehold.co/286x28/151414/ffffff?text=Liko+Development",
            logoAlt: "Liko Development",
            nav: [
                { href: "/#about", label: "About", current: true },
                { href: "/#projects", label: "Projects" },
                { href: "/#blog", label: "Blog" },
                { href: "/#principles", label: "Principles" },
            ],
        },
        footer: {
            contactHeading: "Get in touch",
            email: "info@likodevelopment.com",
            socials: [
                {
                    label: "Liko Development on LinkedIn",
                    href: "https://www.linkedin.com/in/linus-kohler",
                    icon: "linkedin",
                },
            ],
            copyright: "© 2026 Liko Development",
            animated: true,
        },
        scrollTop: {},
        title: "Welcome to Liko",
        subtitle: "Discover curated experiences",
        description:
            "At Liko, we believe that every journey begins with a single moment of inspiration. Our platform brings together the finest destinations, activities, and stories from around the world — each one handpicked for those who seek something truly extraordinary. Whether you are drawn to the quiet majesty of snow-capped mountain peaks, the rhythmic calm of ocean waves at sunset, or the vibrant energy of a bustling city at night, we have something waiting for you.",
        description2:
            "Our team of passionate travelers and local experts works tirelessly to uncover hidden gems and craft experiences that go beyond the ordinary. From immersive cultural encounters to adrenaline-fueled adventures, every recommendation is rooted in authenticity and a deep respect for the places and people that make travel meaningful. We invite you to explore, dream, and plan your next unforgettable chapter with us. The world is vast, and the possibilities are endless — let Liko be your guide to discovering it all.",
        filterHeading: "Explore Our Destinations",
        filterLabel: "Filter by category",
        bottomHeading: "A Glimpse Into the Future",
        bottomDescription:
            "We are constantly evolving and expanding our horizons. Here are some hints about what is coming next — new destinations, innovative features, and experiences that will redefine the way you travel.",
        stackCards: portraitStackCards.slice(0, 4),
        filterCards: destinationCards.slice(0, 5),
        flipCards: featureFlipCards,
    },
};
