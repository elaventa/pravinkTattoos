// Questions for the FAQ section. If any exist, they replace the website's
// default questions. "Order" sets the position (1, 2, 3…).
import { defineField, defineType } from "sanity";

export default defineType({
    name: "faq",
    title: "FAQ",
    type: "document",
    fields: [
        defineField({ name: "question", title: "Question", type: "string", validation: (r) => r.required() }),
        defineField({ name: "answer", title: "Answer", type: "text", rows: 5, validation: (r) => r.required() }),
        defineField({ name: "order", title: "Order", type: "number" }),
    ],
    orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
    preview: { select: { title: "question" } },
});
