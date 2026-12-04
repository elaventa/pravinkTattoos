// One document per studio. Leave a field empty to keep the website's default.
import { defineField, defineType } from "sanity";

export default defineType({
    name: "studio",
    title: "Studios",
    type: "document",
    fields: [
        defineField({
            name: "slug",
            title: "Which studio",
            type: "slug",
            description: "Must be one of: palolem, palolem-agonda, agonda-beach",
            options: { source: "shortName" },
            validation: (r) => r.required(),
        }),
        defineField({ name: "shortName", title: "Name", type: "string", description: 'e.g. "Palolem Plaza"' }),
        defineField({ name: "badge", title: "Label", type: "string", description: 'e.g. "Main Studio", "New Studio"' }),
        defineField({ name: "tagline", title: "One-line description", type: "string" }),
        defineField({ name: "intro", title: "About this studio", type: "text", rows: 4 }),
        defineField({ name: "addressLines", title: "Address (one line per row)", type: "array", of: [{ type: "string" }] }),
        defineField({ name: "mapUrl", title: "Google Maps link", type: "url" }),
        defineField({ name: "directions", title: "How to find us", type: "text", rows: 3 }),
        defineField({ name: "phone", title: "Phone (if different from the main number)", type: "string" }),
        defineField({ name: "googleRating", title: "Google rating", type: "number" }),
        defineField({ name: "googleCount", title: "Google review count", type: "number" }),
        defineField({ name: "open24h", title: "Open 24 hours?", type: "boolean" }),
        defineField({ name: "opens", title: "Opens at (hour, 24h clock)", type: "number", description: "e.g. 10 for 10 am" }),
        defineField({ name: "closes", title: "Closes at (hour, 24h clock)", type: "number", description: "e.g. 23 for 11 pm" }),
        defineField({ name: "sundayCloses", title: "Sunday closes at (if different)", type: "number" }),
    ],
    preview: { select: { title: "shortName", subtitle: "badge" } },
});
