import { useMemo } from "react";
import { graphql, useStaticQuery } from "gatsby";
import baseLocations, { GOOGLE_REVIEWS } from "./locations";
import siteData from "./siteData";
import merge from "./mergeContent";

// Defaults for the hero banner slide (editable in Sanity: Site settings)
export const BANNER_DEFAULT = {
    eyebrow: "Now open",
    title: "Agonda",
    titleItalic: "Beach",
    text: "Our third studio in South Goa. Find us at the one nearest you.",
};

// Defaults for the "Meet the founder" section (Site settings → Founder)
export const FOUNDER_DEFAULT = {
    name: "Prav",
    role: "Founder & Lead Tattoo Artist",
    bio: "A fine-line and delicate dotwork artist, specialising in custom, meaningful and timeless tattoo designs. Every detail is created with patience, balance and care.",
    photo: null, // null = src/images/founder/prav.jpg
};

export const YEARS_DEFAULT = 14;

export const artistSlug = (a) => (a && a.name ? siteData.slugify(a.name) : null);

/**
 * All editable site content: defaults from src/data, with anything the client
 * filled in Sanity Studio laid over the top (fetched at build in gatsby-node).
 */
export const useSiteContent = () => {
    const data = useStaticQuery(graphql`
        query PravSiteContent {
            pravSiteContent {
                json
            }
        }
    `);
    const json = data?.pravSiteContent?.json || "{}";

    return useMemo(() => {
        let o = {};
        try {
            o = JSON.parse(json);
        } catch (e) {
            o = {};
        }
        const settings = merge.mergeSettings(
            { banner: BANNER_DEFAULT, google: GOOGLE_REVIEWS, founder: FOUNDER_DEFAULT, years: YEARS_DEFAULT },
            o.settings
        );
        return {
            locations: merge.mergeStudios(baseLocations, o.studios),
            hours: merge.mergeHours(siteData.HOURS, o.studios),
            artists: merge.mergeArtists(siteData.ARTISTS, o.artists),
            styles: merge.mergeStyles(siteData.STYLES, o.styles),
            faq: merge.mergeFaq(siteData.FAQ, o.faq),
            reviews: merge.cleanReviews(o.reviews),
            coverUps: merge.cleanCoverUps(o.coverUps),
            galleryMeta: Object.fromEntries((o.gallery || []).map((g) => [g._id, g])),
            banner: settings.banner,
            google: settings.google,
            founder: settings.founder,
            years: settings.years,
        };
    }, [json]);
};

export default useSiteContent;
