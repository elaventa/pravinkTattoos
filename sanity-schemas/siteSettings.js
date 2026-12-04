// Site settings – hero banner text and the Google reviews badge.
// Create ONE "Site settings" document in the Studio.
import { defineField, defineType } from "sanity";

export default defineType({
    name: "siteSettings",
    title: "Site settings",
    type: "document",
    fields: [
        defineField({ name: "bannerEyebrow", title: "Banner – small text above the title", type: "string", description: 'e.g. "Now open"' }),
        defineField({ name: "bannerTitle", title: "Banner – title", type: "string", description: 'e.g. "Agonda"' }),
        defineField({ name: "bannerTitleItalic", title: "Banner – title, second line (italic)", type: "string", description: 'e.g. "Beach"' }),
        defineField({ name: "bannerText", title: "Banner – short text", type: "text", rows: 2 }),
        defineField({ name: "googleRating", title: "Google rating (all studios)", type: "number", description: "e.g. 4.9", validation: (r) => r.min(1).max(5) }),
        defineField({ name: "googleReviewCount", title: "Google review count", type: "string", description: 'e.g. "600+"' }),
        defineField({ name: "googleReviewsUrl", title: "Link to read the Google reviews", type: "url" }),
    ],
    preview: { prepare: () => ({ title: "Site settings" }) },
});
