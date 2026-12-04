// Artist details shown in the artist gallery and on the artist pages.
// Photos stay in the website code (src/images/artists); match them by "Which artist".
import { defineField, defineType } from "sanity";

export default defineType({
    name: "artist",
    title: "Artists",
    type: "document",
    fields: [
        defineField({
            name: "key",
            title: "Which artist (photo)",
            type: "string",
            options: {
                list: [
                    { title: "Prav", value: "prav" },
                    { title: "Artist poster 2", value: "artist-2" },
                    { title: "Artist poster 3", value: "artist-3" },
                    { title: "Artist poster 4", value: "artist-4" },
                ],
            },
            validation: (r) => r.required(),
        }),
        defineField({ name: "name", title: "Name", type: "string", description: "Adding a name also creates the artist's own page" }),
        defineField({ name: "role", title: "Role", type: "string", description: 'e.g. "Resident Artist"' }),
        defineField({ name: "years", title: "Years of experience", type: "number" }),
        defineField({ name: "styles", title: "Styles", type: "string", description: 'e.g. "Fine line · Black & grey"' }),
        defineField({ name: "about", title: "Short bio", type: "text", rows: 3 }),
    ],
    preview: { select: { title: "name", subtitle: "role" } },
});
