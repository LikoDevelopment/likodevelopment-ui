/** Shared demo content for the stories. */

export const destinationCards = [
    {
        heading: "Mountain Retreat",
        text: "Escape to the serene mountains and enjoy breathtaking views with fresh alpine air.",
        imageSrc: "https://placehold.co/600x400/4a564b/ffffff?text=Mountains",
        imageAlt: "Mountain landscape",
        buttonLabel: "Book Now",
        tags: [{ label: "Nature" }, { label: "Popular" }],
    },
    {
        heading: "Ocean Breeze",
        text: "Relax by the coast with the soothing sound of waves and golden sunsets.",
        imageSrc: "https://placehold.co/600x400/627663/ffffff?text=Ocean",
        imageAlt: "Ocean view",
        buttonLabel: "Explore",
        tags: [{ label: "Beach" }, { label: "Relaxation" }],
    },
    {
        heading: "Forest Walk",
        text: "Discover hidden trails through ancient forests and reconnect with nature.",
        imageSrc: "https://placehold.co/600x400/7d937e/ffffff?text=Forest",
        imageAlt: "Forest path",
        buttonLabel: "Enjoy",
        tags: [{ label: "Adventure" }, { label: "Nature" }],
    },
    {
        heading: "City Lights",
        text: "Experience the vibrant nightlife and cultural richness of the city.",
        imageSrc: "https://placehold.co/600x400/322f2f/ffffff?text=City",
        imageAlt: "City skyline",
        buttonLabel: "Discover",
        tags: [{ label: "Urban" }],
    },
    {
        heading: "Desert Dunes",
        text: "Witness the vast golden dunes stretching endlessly under a clear sky.",
        imageSrc: "https://placehold.co/600x400/7c7272/ffffff?text=Desert",
        imageAlt: "Desert landscape",
        tags: [{ label: "Adventure" }, { label: "Exotic" }],
    },
    {
        heading: "Lake Serenity",
        text: "Find peace by the still waters of a pristine mountain lake.",
        imageSrc: "https://placehold.co/600x400/95b196/ffffff?text=Lake",
        imageAlt: "Lake view",
        buttonLabel: "Visit",
        tags: [{ label: "Relaxation" }, { label: "Nature" }],
    },
];

/** Fourteen cards, enough for three pages of the card grid. */
export const manyDestinationCards = [
    ...destinationCards,
    ...destinationCards.map((card) => ({ ...card, heading: `${card.heading} II` })),
    ...destinationCards.slice(0, 2).map((card) => ({ ...card, heading: `${card.heading} III` })),
];

export const portraitStackCards = [
    {
        imageSrc: "https://placehold.co/400x530/4a564b/ffffff?text=Mountains",
        imageAlt: "Mountain landscape",
        caption: "Escape to the serene mountains",
    },
    {
        imageSrc: "https://placehold.co/400x530/627663/ffffff?text=Ocean",
        imageAlt: "Ocean view",
        caption: "Relax by the coast with golden sunsets",
    },
    {
        imageSrc: "https://placehold.co/400x530/7d937e/ffffff?text=Forest",
        imageAlt: "Forest path",
        caption: "Discover hidden trails through ancient forests",
    },
    {
        imageSrc: "https://placehold.co/400x530/322f2f/ffffff?text=City",
        imageAlt: "City skyline",
        caption: "Experience the vibrant nightlife",
    },
    {
        imageSrc: "https://placehold.co/400x530/7c7272/ffffff?text=Desert",
        imageAlt: "Desert landscape",
    },
];

export const processFlipCards = [
    {
        heading: "Research",
        text: "We begin by understanding your goals, audience, and market landscape to lay a solid foundation for the project.",
    },
    {
        heading: "Design",
        text: "Our designers craft wireframes and visual concepts that align with your brand identity and user expectations.",
    },
    {
        heading: "Develop",
        text: "Engineers bring the designs to life with clean, performant code — building features iteratively with continuous feedback.",
    },
    {
        heading: "Launch",
        text: "After thorough testing and refinement, we deploy your product and provide ongoing support to ensure success.",
    },
];

export const featureFlipCards = [
    {
        heading: "AI Itineraries",
        text: "Personalised itineraries powered by AI — your perfect trip, planned in seconds.",
    },
    {
        heading: "Live Guides",
        text: "Live local guides connecting you with authentic experiences in real time.",
    },
    {
        heading: "Eco Scores",
        text: "Sustainable travel scores helping you make eco-conscious choices effortlessly.",
    },
    {
        heading: "AR Previews",
        text: "Augmented reality previews — explore destinations before you even pack your bags.",
    },
];

export const blogPosts = [
    {
        heading: "Build Fast Without Losing Control: A Stable Digital Foundation for the Future",
        text: "How content management and the frontend could fit together in the upcoming years, for large and long-living web solutions that go beyond a small one-time created site.",
        date: "28 October 2026",
        dateTime: "2026-10-28",
        buttonLabel: "Read post",
        buttonUrl: "#build-fast",
        tags: [{ label: "Development" }, { label: "CMS" }, { label: "Storybook" }, { label: "AI" }],
    },
    {
        heading: "Designing Trails for Every Season",
        text: "What we learned from a year of planning routes that work in snow, rain and summer heat.",
        date: "12 November 2026",
        dateTime: "2026-11-12",
        imageSrc: "https://placehold.co/1200x800/4a564b/ffffff?text=Trails",
        imageAlt: "Trail through a forest",
        buttonLabel: "Read post",
        buttonUrl: "#trails",
        tags: [{ label: "Nature" }, { label: "Planning" }],
    },
    {
        heading: "Five Quiet Places by the Sea",
        text: "Small harbours and empty beaches, and how to reach them without a car.",
        date: "14 August 2026",
        dateTime: "2026-08-14",
        buttonLabel: "Read post",
        buttonUrl: "#quiet-places",
        tags: [{ label: "Beach" }],
    },
];
