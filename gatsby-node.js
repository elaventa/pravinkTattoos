const path = require("path");
const fs = require("fs");
const { createClient } = require("@sanity/client");
const { ARTISTS, STYLES } = require("./src/data/siteData");
const { mergeArtists, mergeStyles, mergeContact, slugify } = require("./src/data/mergeContent");

// ---------------------------------------------------------------------------
// Everything the client edits in Sanity Studio, fetched once per build with
// GROQ. The build still works before these document types exist in the
// Studio, or if Sanity can't be reached – the defaults in src/data are used.
// Only published documents are used (drafts never reach the website).
// ---------------------------------------------------------------------------
const IMG = `{ crop, hotspot, alt, _key, "asset": asset->{ _id, url, "metadata": metadata{ lqip, dimensions } } }`;

const CONTENT_QUERY = `{
  "settings": *[_type == "siteSettings"][0]{
    bannerShow, bannerEyebrow, bannerTitle, bannerTitleItalic, bannerText, "bannerImage": bannerImage${IMG},
    phone, whatsapp, email, instagram,
    yearsExperience, founderName, founderRole, founderBio, "founderPhoto": founderPhoto${IMG},
    googleRating, googleReviewCount, googleReviewsUrl
  },
  "studios": *[_type == "studio"]{
    slug, shortName, badge, tagline, intro, addressLines, mapUrl, directions, phone,
    googleRating, googleCount, open24h, opens, closes, sundayCloses,
    temporarilyClosed, closedMessage,
    "storefront": storefront${IMG}, "photos": photos[]${IMG}, "interior": interior[]${IMG}
  },
  "artists": *[_type == "artist"]{
    _id, name, role, years, styles, about, instagram, studios, hidden, order,
    "photo": photo${IMG}, "work": work[]${IMG},
    "gallery": *[_type == "galleryImage" && artist._ref == ^._id]{ "img": image${IMG}, alt }
  },
  "styles": *[_type == "tattooStyle"]{
    title, "slug": slug.current, headline, intro, goodFor, metaDescription, hidden, order,
    "categories": galleryCategories[]->title,
    "coverImage": coverImage${IMG}, "images": images[]${IMG}
  },
  "faq": *[_type == "faq"] | order(order asc){ question, answer },
  "reviews": *[_type == "review"] | order(coalesce(date, _createdAt) desc){
    _id, reviewer, comment, rating, source, studio, date, country
  },
  "coverUps": *[_type == "coverUp"]{
    _id, title, order, "before": before${IMG}, "after": after${IMG}, "video": video.asset->url
  },
  "gallery": *[_type == "galleryImage"]{ _id, alt, studio, "artist": artist->name }
}`;

// Optional: PRAV_CONTENT_FILE=some.json uses a saved copy instead of Sanity
// (handy for testing without internet).
const loadContent = async (reporter) => {
    if (process.env.PRAV_CONTENT_FILE) {
        reporter.info(`[prav] Using content from ${process.env.PRAV_CONTENT_FILE}`);
        return JSON.parse(fs.readFileSync(process.env.PRAV_CONTENT_FILE, "utf8"));
    }
    const client = createClient({
        projectId: "wqxh6wum",
        dataset: "production",
        apiVersion: "2024-01-01",
        useCdn: false,
        perspective: "published",
        token: process.env.SANITY_TOKEN,
    });
    return Promise.race([
        client.fetch(CONTENT_QUERY),
        new Promise((_, reject) => setTimeout(() => reject(new Error("timed out")), 20000)),
    ]);
};

// Gallery photos tagged with an artist come back as { img, alt }
const tidy = (content) => {
    (content.artists || []).forEach((a) => {
        a.gallery = (a.gallery || [])
            .filter((g) => g && g.img)
            .map((g) => ({ ...g.img, alt: g.alt || g.img.alt }));
    });
    return content;
};

let siteContent = {};

exports.createSchemaCustomization = ({ actions }) => {
    actions.createTypes(`
        type PravSiteContent implements Node @dontInfer {
            json: String
        }
    `);
};

exports.sourceNodes = async ({ actions, createNodeId, createContentDigest, reporter }) => {
    let content = {};
    try {
        content = tidy((await loadContent(reporter)) || {});
        const n = (k) => (content[k] || []).length;
        reporter.info(
            `[prav] Sanity content: settings ${content.settings ? "yes" : "no"}, ${n("studios")} studios, ` +
                `${n("artists")} artists, ${n("styles")} styles, ${n("faq")} FAQs, ${n("reviews")} reviews, ` +
                `${n("coverUps")} cover-ups`
        );
    } catch (e) {
        reporter.warn(`[prav] Could not load editable content from Sanity (${e.message}) – using defaults.`);
    }
    siteContent = content || {};
    const json = JSON.stringify(siteContent);
    actions.createNode({
        id: createNodeId("prav-site-content"),
        json,
        internal: { type: "PravSiteContent", contentDigest: createContentDigest(json) },
    });
};

// Contact details (Site settings → Contact) as build-time constants, so every
// phone / WhatsApp / Instagram / email link on the site follows the Studio.
exports.onCreateWebpackConfig = ({ actions, plugins }) => {
    actions.setWebpackConfig({
        plugins: [
            plugins.define({
                __PRAV_CONTACT__: JSON.stringify(mergeContact({}, siteContent.settings)),
            }),
        ],
    });
};

// ---------------------------------------------------------------------------
// Pages: one per tattoo style (/tattoos/<slug>/) and one per named artist
// (/artists/<slug>/).
// ---------------------------------------------------------------------------
exports.createPages = async ({ actions, reporter }) => {
    const styles = mergeStyles(STYLES, siteContent.styles);
    styles.forEach((style) => {
        actions.createPage({
            path: `/tattoos/${style.slug}/`,
            component: path.resolve("./src/templates/StylePage.jsx"),
            context: { slug: style.slug },
        });
    });

    const seen = new Set();
    mergeArtists(ARTISTS, siteContent.artists)
        .filter((a) => a.name)
        .forEach((a) => {
            const slug = slugify(a.name);
            if (seen.has(slug)) {
                reporter.warn(`[prav] Two artists are called "${a.name}" – only the first gets a page.`);
                return;
            }
            seen.add(slug);
            actions.createPage({
                path: `/artists/${slug}/`,
                component: path.resolve("./src/templates/ArtistPage.jsx"),
                context: { key: a.key },
            });
        });
};
