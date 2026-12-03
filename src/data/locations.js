// Single source of truth for all Prav Ink Tattoos studios.
// Every location page, the home-page "Our Studios" section, the hero banner,
// the footer and the SEO structured data read from this file.
//
// TODO (client): fill in the fields marked TODO for the two newer studios.
// Anything left as null is simply hidden on the site (nothing breaks).

export const SITE_URL = "https://pravinktattoo.com";
export const BRAND = "Prav Ink Tattoos";
export const PHONE = "+919921209571";
export const PHONE_DISPLAY = "+91 99212 09571";
export const EMAIL = "pravinkhavadiya@gmail.com";
export const INSTAGRAM = "https://instagram.com/pravinktattoos";
export const WHATSAPP = "https://wa.me/919921209571";

const locations = [
    {
        slug: "palolem",
        name: "Prav Ink Tattoos – Palolem Beach",
        shortName: "Palolem Beach",
        badge: "Main Studio",
        tagline: "Our original studio, steps from Palolem Beach",
        intro:
            "Our main studio sits right on Palolem Beach, near Sun Moon Guest House. This is where Prav Ink Tattoos started, and where most of our custom fine-line, dot-work and black & grey pieces are designed and inked.",
        addressLines: [
            "Shop No.1, House No.235/C",
            "Beach Near Sun Moon Guest House",
            "Palolem, Canacona, Goa 403702",
        ],
        street: "Shop No.1, House No.235/C, Beach Near Sun Moon Guest House",
        locality: "Palolem, Canacona",
        mapUrl: "https://goo.gl/maps/2qoAQDcxfps4hM4H8",
        directions:
            "Walk along Palolem Beach towards Sun Moon Guest House – our studio is Shop No.1 in House No.235/C, right beside it. Not sure? Send us a WhatsApp and we'll share a live location pin.",
        // Images from src/images/branch-work shown on this page
        work: [
            "lord-shiva-tattoo.jpg",
            "ganesha-fine-line-tattoo.jpg",
            "adam-and-eve-tattoo.jpg",
            "celestial-dotwork-tattoo.jpg",
            "fine-line-hand-tattoo.jpg",
            "lord-ganesha-red-tattoo.jpg",
        ],
    },
    {
        slug: "palolem-agonda",
        name: "Prav Ink Tattoos – Palolem–Agonda Road",
        shortName: "Palolem–Agonda Road",
        badge: "Premium Studio",
        tagline: "Our premium studio between Palolem and Agonda",
        intro:
            "Opened last year, our premium studio sits on the road between Palolem and Agonda – easy to reach from either beach. A spacious, air-conditioned setting for longer sessions, sleeves and detailed custom work.",
        // TODO (client): exact address of the Palolem–Agonda studio
        addressLines: null,
        street: null,
        locality: "Between Palolem and Agonda, Canacona",
        // TODO (client): Google Maps share link for this studio
        mapUrl: null,
        // TODO (client): a nearby landmark makes this much more useful
        directions:
            "Located on the main road between Palolem and Agonda beaches. Message us on WhatsApp for a live location pin and we'll guide you in.",
        work: [
            "ganesha-sleeve-tattoo.jpg",
            "forearm-sleeve-tattoo.jpg",
            "sacred-geometry-tattoo.jpg",
            "krishna-color-tattoo.jpg",
            "indian-heritage-stamp-tattoo.jpg",
            "tattoo-real-stories.jpg",
        ],
    },
    {
        slug: "agonda-beach",
        name: "Prav Ink Tattoos – Agonda Beach",
        shortName: "Agonda Beach",
        badge: "New Studio",
        tagline: "Our newest studio, right on Agonda Beach",
        intro:
            "Our newest studio brings Prav Ink Tattoos to Agonda Beach. Same artists, same hygiene standards and the same custom-design process – now a short walk from the sand at Agonda.",
        // TODO (client): exact address of the Agonda Beach studio
        addressLines: null,
        street: null,
        locality: "Agonda Beach, Canacona",
        // TODO (client): Google Maps share link for this studio
        mapUrl: null,
        // TODO (client): add a nearby landmark
        directions:
            "Find us on Agonda Beach. Message us on WhatsApp for a live location pin and we'll guide you in.",
        work: [
            "om-fine-line-tattoo.jpg",
            "fine-line-memorial-tattoo.jpg",
            "chameleon-color-realism-tattoo.jpg",
            "hummingbird-color-tattoo.jpg",
            "lizard-vine-tattoo.jpg",
            "sacred-geometry-arm-tattoo.jpg",
        ],
    },
];

// Artists shown on the studio pages (photos in src/images/artists).
// TODO (client): add the names of the three artists in the posters
// (artist-2, artist-3, artist-4). Until then they show as "Resident Artist".
export const ARTISTS = [
    {
        file: "artist-prav.jpg",
        name: "Prav",
        role: "Founder · Lead Artist",
        years: 14,
        styles: "Fine line · Delicate dot work · Black & grey realism",
        about: "Specialising in fine-line tattoos, delicate dot work and precise, elegant custom designs. Every detail is created with patience, balance and care.",
    },
    {
        file: "artist-2.jpg",
        name: null,
        role: "Resident Artist",
        years: null,
        styles: "Custom tattoos · Fine line · Black & grey",
        about: null,
    },
    {
        file: "artist-3.jpg",
        name: null,
        role: "Resident Artist",
        years: null,
        styles: "Custom tattoos · Fine line · Black & grey · Spiritual",
        about: null,
    },
    {
        file: "artist-4.jpg",
        name: null,
        role: "Resident Artist",
        years: null,
        styles: "Custom tattoos · Fine line · Black & grey · Spiritual",
        about: null,
    },
];

export const SERVICES = [
    "Custom tattoo design",
    "Fine-line & dot-work tattoos",
    "Black & grey realism",
    "Colour realism",
    "Spiritual & Indian-heritage tattoos",
    "Cover-ups & touch-ups",
];

// Map a filename like "lord-shiva-tattoo.jpg" to readable alt text
export const altFromFile = (file, place) =>
    `${file.replace(/\.(jpe?g|png)$/i, "").replace(/-/g, " ")} by Prav Ink Tattoos${place ? `, ${place}, Goa` : ", Goa"}`;

export const locationUrl = (loc) => `${SITE_URL}/${loc.slug}/`;

// schema.org structured data so Google / AI search see 3 branches of one brand
export const locationSchema = (loc) => {
    const data = {
        "@context": "https://schema.org",
        "@type": "TattooParlor",
        "@id": `${locationUrl(loc)}#studio`,
        name: loc.name,
        url: locationUrl(loc),
        telephone: PHONE,
        email: EMAIL,
        image: `${SITE_URL}/icons/icon-512x512.png`,
        priceRange: "₹₹",
        address: {
            "@type": "PostalAddress",
            ...(loc.street ? { streetAddress: loc.street } : {}),
            addressLocality: loc.locality,
            addressRegion: "Goa",
            postalCode: "403702",
            addressCountry: "IN",
        },
        ...(loc.mapUrl ? { hasMap: loc.mapUrl } : {}),
        sameAs: [INSTAGRAM],
        parentOrganization: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: BRAND,
            url: `${SITE_URL}/`,
        },
    };
    return data;
};

export const organizationSchema = () => ({
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND,
    url: `${SITE_URL}/`,
    telephone: PHONE,
    email: EMAIL,
    sameAs: [INSTAGRAM],
    subOrganization: locations.map((loc) => ({
        "@type": "TattooParlor",
        "@id": `${locationUrl(loc)}#studio`,
        name: loc.name,
        url: locationUrl(loc),
    })),
});

export default locations;
