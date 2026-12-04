// Shared site content used by both the pages (React) and gatsby-node.js
// (which builds the style and artist pages). CommonJS so Node can read it.
//
// Most of this can also be edited by the client in Sanity Studio – anything
// filled in there overrides the defaults below (see sanity-schemas/README.md).

// ---------------------------------------------------------------------------
// Opening hours (Indian time) – defaults; the client edits them in Sanity
// Studio (Studios → Opening hours). "24/7" = open 24 hours. Otherwise
// [open, close] in 24h hours per weekday (10.5 = 10:30).
// ---------------------------------------------------------------------------
// Every studio: 10:30 am – 11:20 pm, every day (client, Dec 2026)
const DAILY = [10.5, 23 + 20 / 60];
const EVERY_DAY = { mon: DAILY, tue: DAILY, wed: DAILY, thu: DAILY, fri: DAILY, sat: DAILY, sun: DAILY };
const HOURS = {
    palolem: EVERY_DAY,
    "palolem-agonda": EVERY_DAY,
    "agonda-beach": EVERY_DAY,
};

// ---------------------------------------------------------------------------
// Artists (photos in src/images/artists). An artist with a name gets their own
// page at /artists/<slug>/. TODO (client): names for artist-2, -3 and -4.
// `work`: files from src/images/branch-work done by this artist (optional).
// ---------------------------------------------------------------------------
const ARTISTS = [
    {
        key: "prav",
        file: "artist-prav.jpg",
        name: "Prav",
        role: "Founder · Lead Artist",
        years: 14,
        styles: "Fine line · Delicate dot work · Black & grey realism",
        about:
            "Specialising in fine-line tattoos, delicate dot work and precise, elegant custom designs. Every detail is created with patience, balance and care.",
        work: [],
    },
    {
        key: "artist-2",
        file: "artist-2.jpg",
        name: null,
        role: "Resident Artist",
        years: null,
        styles: "Custom tattoos · Fine line · Black & grey",
        about: null,
        work: [],
    },
    {
        key: "artist-3",
        file: "artist-3.jpg",
        name: null,
        role: "Resident Artist",
        years: null,
        styles: "Custom tattoos · Fine line · Black & grey · Spiritual",
        about: null,
        work: [],
    },
    {
        key: "artist-4",
        file: "artist-4.jpg",
        name: null,
        role: "Resident Artist",
        years: null,
        styles: "Custom tattoos · Fine line · Black & grey · Spiritual",
        about: null,
        work: [],
    },
];

const slugify = (s) =>
    String(s)
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/[\s_]+/g, "-");

// ---------------------------------------------------------------------------
// Tattoo styles – one landing page each at /tattoos/<slug>/ (for Google),
// linked from the "Tattoo Portfolio" tiles. `galleryMatch`: words used to
// pre-select the matching tab in the Sanity gallery.
// ---------------------------------------------------------------------------
const STYLES = [
    {
        slug: "fine-line-tattoos-goa",
        short: "fine-line",
        tile: "fine-line-hand-tattoo.jpg", // home-page tile (src/images/branch-work)
        tilePos: "72% 50%",
        title: "Fine Line Tattoos",
        h1: "Fine Line Tattoos in Goa",
        metaDescription:
            "Delicate fine line tattoos in Palolem & Agonda, South Goa. Custom minimal designs by Prav Ink Tattoos – 3 studios, 14 years of experience.",
        intro: [
            "Fine line tattoos use thin, precise needlework to create light, elegant designs – script, botanicals, small symbols and minimal portraits that sit softly on the skin.",
            "It is the style our founder Prav is best known for. Every line is planned so it stays crisp and readable as the tattoo heals and ages.",
        ],
        good: ["Names, dates and script", "Botanical and floral pieces", "Small symbols and minimal designs", "First tattoos"],
        images: ["fine-line-hand-tattoo.jpg", "fine-line-memorial-tattoo.jpg", "om-fine-line-tattoo.jpg", "adam-and-eve-tattoo.jpg"],
        galleryMatch: ["fine", "minimal", "line"],
    },
    {
        slug: "dotwork-tattoos-goa",
        short: "dotwork",
        tile: "celestial-dotwork-tattoo.jpg", // home-page tile (src/images/branch-work)
        tilePos: "75% 50%",
        title: "Delicate Dotwork",
        h1: "Dotwork Tattoos in Goa",
        metaDescription:
            "Delicate dotwork tattoos in South Goa – stippled shading, celestial and geometric designs by Prav Ink Tattoos in Palolem & Agonda.",
        intro: [
            "Dotwork builds shading out of thousands of tiny dots instead of solid lines, giving soft gradients and a hand-drawn, almost engraved look.",
            "It suits celestial designs, mandalas and sacred geometry, and pairs beautifully with fine line work.",
        ],
        good: ["Celestial and moon designs", "Mandalas", "Soft stippled shading", "Ornamental pieces"],
        images: ["celestial-dotwork-tattoo.jpg", "sacred-geometry-arm-tattoo.jpg", "sacred-geometry-tattoo.jpg"],
        galleryMatch: ["dot", "stipple"],
    },
    {
        slug: "mandala-geometric-tattoos-goa",
        short: "mandala",
        tile: "sacred-geometry-tattoo.jpg", // home-page tile (src/images/branch-work)
        tilePos: "75% 50%",
        title: "Mandala & Geometric",
        h1: "Mandala & Geometric Tattoos in Goa",
        metaDescription:
            "Mandala, sacred geometry and geometric tattoos in Palolem & Agonda, Goa. Precise custom designs by Prav Ink Tattoos.",
        intro: [
            "Mandalas and sacred geometry depend on symmetry and precision – a slightly crooked line shows. Our artists draw each design to fit the curve of your body before a single line is tattooed.",
            "Designs can be bold and graphic or combined with dotwork for a softer finish.",
        ],
        good: ["Mandalas", "Sacred geometry and Fibonacci spirals", "Geometric patterns", "Shoulder and forearm pieces"],
        images: ["sacred-geometry-tattoo.jpg", "sacred-geometry-arm-tattoo.jpg", "celestial-dotwork-tattoo.jpg"],
        galleryMatch: ["mandala", "geomet", "sacred"],
    },
    {
        slug: "black-and-grey-tattoos-goa",
        short: "black-grey",
        tile: "lord-shiva-tattoo.jpg", // home-page tile (src/images/branch-work)
        tilePos: "75% 50%",
        title: "Black & Grey Tattoos",
        h1: "Black & Grey Tattoos in Goa",
        metaDescription:
            "Black and grey realism tattoos in South Goa – portraits, deities and sleeves by Prav Ink Tattoos, Palolem & Agonda.",
        intro: [
            "Black and grey tattoos use layered shades of black ink to create depth, light and texture – from realistic portraits to bold spiritual pieces and full sleeves.",
            "They age gracefully and suit almost any skin tone and placement.",
        ],
        good: ["Realistic portraits", "Deities and spiritual pieces", "Sleeves and large pieces", "Animals and nature"],
        images: ["lord-shiva-tattoo.jpg", "ganesha-sleeve-tattoo.jpg", "forearm-sleeve-tattoo.jpg", "lizard-vine-tattoo.jpg"],
        galleryMatch: ["black", "grey", "gray", "realis"],
    },
    {
        slug: "spiritual-tattoos-goa",
        short: "spiritual",
        tile: "ganesha-fine-line-tattoo.jpg", // home-page tile (src/images/branch-work)
        tilePos: "75% 50%",
        title: "Spiritual & Symbolic",
        h1: "Spiritual Tattoos in Goa",
        metaDescription:
            "Om, Ganesha, Shiva, Krishna and other spiritual tattoos in Palolem & Agonda, Goa – meaningful custom designs by Prav Ink Tattoos.",
        intro: [
            "Om, Ganesha, Shiva, Krishna, the lotus – spiritual tattoos carry deep personal meaning. We take time to understand what the symbol means to you and design it with respect.",
            "From a tiny fine line Om to a detailed Ganesha sleeve, every piece is drawn for you.",
        ],
        good: ["Om and lotus", "Ganesha, Shiva and Krishna", "Indian heritage designs", "Meaningful symbols"],
        images: ["ganesha-fine-line-tattoo.jpg", "lord-shiva-tattoo.jpg", "om-fine-line-tattoo.jpg", "krishna-color-tattoo.jpg", "lord-ganesha-red-tattoo.jpg", "indian-heritage-stamp-tattoo.jpg"],
        galleryMatch: ["spirit", "religio", "god", "symbol", "ganesh", "shiva"],
    },
    {
        slug: "custom-tattoos-goa",
        short: "custom",
        tile: "ganesha-sleeve-tattoo.jpg", // home-page tile (src/images/branch-work)
        tilePos: "72% 50%",
        title: "Custom Tattoos",
        h1: "Custom Tattoo Designs in Goa",
        metaDescription:
            "One-of-a-kind custom tattoo designs in South Goa – sleeves, colour realism and personal pieces by Prav Ink Tattoos, Palolem & Agonda.",
        intro: [
            "Bring an idea, a photo, a memory – or nothing at all. Our artists turn it into a design made only for you, sized and shaped for where it will sit on your body.",
            "We design in every style we tattoo: fine line, dotwork, geometric, black & grey and colour.",
        ],
        good: ["Sleeves and large pieces", "Colour realism", "Cover-up ideas", "Completely original designs"],
        images: ["ganesha-sleeve-tattoo.jpg", "chameleon-color-realism-tattoo.jpg", "hummingbird-color-tattoo.jpg", "forearm-sleeve-tattoo.jpg", "krishna-color-tattoo.jpg", "lizard-vine-tattoo.jpg"],
        galleryMatch: ["custom", "colour", "color"],
    },
];

// ---------------------------------------------------------------------------
// FAQ (home page + Google rich results). Please have the client check these.
// ---------------------------------------------------------------------------
const FAQ = [
    {
        q: "Does getting a tattoo hurt?",
        a: "Most people describe it as a scratching or stinging feeling – very manageable for most clients. It depends on the placement: fleshy areas like the outer arm or thigh hurt less than bony spots like the ribs, ankles or spine. Your artist will check in with you and you can take breaks whenever you need.",
    },
    {
        q: "How long does a tattoo take?",
        a: "Small, simple designs can often be finished in a single short session. Larger or very detailed pieces can take several hours or be split over more than one session. Your artist will give you an estimate during the consultation.",
    },
    {
        q: "Can I walk in, or do I need to book?",
        a: "You're welcome to walk in to any of our three studios to talk to an artist about your idea. To be sure of a time slot – especially in peak season – message us on WhatsApp and we'll book you in.",
    },
    {
        q: "How much does a tattoo cost?",
        a: "The price depends on the size, detail and placement of the design. Send us your idea on WhatsApp or use the form on this page and we'll give you a clear quote before we start.",
    },
    {
        q: "Can I swim or go in the sun after getting a tattoo?",
        a: "Not straight away. Keep your new tattoo out of the sea, pools and direct sun until it has healed – usually around two to three weeks. After that, use a high-SPF sunscreen on it to keep it sharp. See our aftercare guide for the full routine.",
    },
    {
        q: "Is it safe and hygienic?",
        a: "Yes. We follow strict hygiene protocols in all our studios and use single-use needles for every client, so you can relax and enjoy the experience.",
    },
    {
        q: "Can you design something custom for me?",
        a: "Absolutely – most of our work is custom. Share your idea, reference photos or the meaning you want to capture, and your artist will draw a design for you and refine it with you before tattooing.",
    },
    {
        q: "How should I prepare for my session?",
        a: "Get a good night's sleep, eat a proper meal beforehand, drink plenty of water and avoid alcohol for 24 hours. Wear comfortable clothes that give easy access to the area being tattooed.",
    },
];

module.exports = { HOURS, ARTISTS, STYLES, FAQ, slugify };
