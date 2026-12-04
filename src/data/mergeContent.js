// Merges content the client edits in Sanity Studio over the defaults in code.
// Rules:
//  - single values: an empty Sanity field never overwrites a default
//  - lists the client manages as a whole (artists, tattoo styles, FAQ): once
//    there is at least one document in Sanity, the Sanity list is used as is;
//    with none, the defaults show
//  - reviews and cover-ups come from Sanity only
// CommonJS so both gatsby-node.js and the React pages can use it.

const filled = (v) =>
    v !== null && v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0);

const overlay = (base, extra, fields) => {
    const out = { ...base };
    if (!extra) return out;
    fields.forEach(([from, to = from]) => {
        if (filled(extra[from])) out[to] = extra[from];
    });
    return out;
};

const byOrder = (a, b) => (a.order ?? 9999) - (b.order ?? 9999);

const slugify = (s) =>
    String(s)
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/[\s_]+/g, "-");

// ---------------------------------------------------------------------------
// Studios
// ---------------------------------------------------------------------------
const STUDIO_FIELDS = [
    ["shortName"], ["badge"], ["tagline"], ["intro"], ["addressLines"],
    ["mapUrl"], ["directions"], ["phone"], ["storefront"],
];

const mergeStudios = (studios, overrides = []) =>
    studios.map((s) => {
        const o = (overrides || []).find((x) => x && x.slug === s.slug);
        if (!o) return s;
        const merged = overlay(s, o, STUDIO_FIELDS);
        // tattoo photos uploaded for this studio replace the built-in ones
        const photos = (o.photos || []).filter((p) => p && p.asset);
        if (photos.length) merged.work = photos;
        // "Inside the studio" photos (Sanity only)
        merged.interior = (o.interior || []).filter((p) => p && p.asset);
        if (filled(o.googleRating) || filled(o.googleCount)) {
            merged.google = {
                ...(s.google || {}),
                ...(filled(o.googleRating) ? { rating: Number(o.googleRating) } : {}),
                ...(filled(o.googleCount) ? { count: Number(o.googleCount) } : {}),
                url: (s.google && s.google.url) || s.mapUrl,
            };
        }
        if (o.temporarilyClosed) {
            merged.closed = o.closedMessage || "Temporarily closed";
        }
        return merged;
    });

// "10:30 am" -> 10.5, "11:20 pm" -> 23.33, "22:30" -> 22.5 (null if unreadable)
const parseTime = (v) => {
    if (typeof v === "number") return v;
    const m = String(v || "").trim().match(/^(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?$/i);
    if (!m) return null;
    let h = Number(m[1]) % (m[3] ? 12 : 24 + 1);
    if (m[3] && m[3].toLowerCase() === "pm") h += 12;
    return h + Number(m[2] || 0) / 60;
};

const mergeHours = (hours, overrides = []) => {
    const out = { ...hours };
    (overrides || []).forEach((o) => {
        if (!o || !o.slug) return;
        // the time fields ("10:30 am") win over the older whole-hour fields
        const opens = parseTime(filled(o.openTime) ? o.openTime : o.opens);
        let closes = parseTime(filled(o.closeTime) ? o.closeTime : o.closes);
        let sunCloses = parseTime(filled(o.sundayCloseTime) ? o.sundayCloseTime : o.sundayCloses);
        if (o.temporarilyClosed) out[o.slug] = { closed: o.closedMessage || "Temporarily closed" };
        else if (o.open24h === true) out[o.slug] = "24/7";
        else if (opens !== null && closes !== null) {
            if (closes <= opens) closes += 24; // closes after midnight
            if (sunCloses !== null && sunCloses <= opens) sunCloses += 24;
            const day = [opens, closes];
            const sun = sunCloses !== null ? [opens, sunCloses] : day;
            out[o.slug] = { mon: day, tue: day, wed: day, thu: day, fri: day, sat: day, sun };
        }
    });
    return out;
};

// ---------------------------------------------------------------------------
// Artists – the Sanity list replaces the defaults once it has anyone in it
// ---------------------------------------------------------------------------
const mergeArtists = (artists, overrides = []) => {
    const list = (overrides || []).filter((a) => a && a.photo && a.photo.asset && !a.hidden);
    if (!list.length) return artists;
    return list.sort(byOrder).map((a) => ({
        key: a._id,
        name: a.name || null,
        role: a.role || "Resident Artist",
        years: a.years || null,
        styles: a.styles || "",
        about: a.about || null,
        instagram: a.instagram || null,
        studios: a.studios || [],
        photo: a.photo,
        work: [...(a.work || []), ...(a.gallery || [])].filter((p) => p && p.asset),
    }));
};

// ---------------------------------------------------------------------------
// Tattoo styles (portfolio tiles + /tattoos/<slug>/ pages)
// ---------------------------------------------------------------------------
const mergeStyles = (styles, overrides = []) => {
    const list = (overrides || []).filter((s) => s && s.slug && s.title && !s.hidden);
    if (!list.length) return styles;
    return list.sort(byOrder).map((s) => {
        const base = styles.find((d) => d.slug === s.slug) || {};
        const images = (s.images || []).filter((p) => p && p.asset);
        return {
            ...base,
            slug: s.slug,
            short: base.short || s.slug,
            title: s.title,
            h1: s.headline || base.h1 || s.title,
            metaDescription: s.metaDescription || base.metaDescription || "",
            intro: filled(s.intro) ? s.intro : base.intro || [],
            good: filled(s.goodFor) ? s.goodFor : base.good || [],
            images: images.length ? images : base.images || [],
            tile: (s.coverImage && s.coverImage.asset) ? s.coverImage : images[0] || base.tile,
            categories: (s.categories || []).filter(Boolean),
            galleryMatch: base.galleryMatch || [],
        };
    });
};

const mergeFaq = (faq, overrides = []) => {
    const list = (overrides || []).filter((f) => f && filled(f.question) && filled(f.answer));
    return list.length ? list.map((f) => ({ q: f.question, a: f.answer })) : faq;
};

// ---------------------------------------------------------------------------
// Site settings: banner, Google badge, founder, contact
// ---------------------------------------------------------------------------
const mergeSettings = (defaults, s) => {
    s = s || {};
    const banner = overlay(defaults.banner, s, [
        ["bannerEyebrow", "eyebrow"], ["bannerTitle", "title"],
        ["bannerTitleItalic", "titleItalic"], ["bannerText", "text"], ["bannerImage", "image"],
    ]);
    banner.show = s.bannerShow !== false;
    return {
        banner,
        google: overlay(defaults.google, s, [
            ["googleRating", "rating"], ["googleReviewCount", "count"], ["googleReviewsUrl", "url"],
        ]),
        founder: overlay(defaults.founder, s, [
            ["founderName", "name"], ["founderRole", "role"], ["founderBio", "bio"], ["founderPhoto", "photo"],
        ]),
        years: filled(s.yearsExperience) ? Number(s.yearsExperience) : defaults.years,
    };
};

// Contact details: "+91 99212 09571" -> { phone: "+919921209571", ... }
const digits = (v) => String(v || "").replace(/[^\d+]/g, "");
const mergeContact = (defaults, s) => {
    s = s || {};
    const out = { ...defaults };
    if (filled(s.phone)) {
        out.phone = digits(s.phone);
        out.phoneDisplay = s.phone.trim();
    }
    if (filled(s.whatsapp)) out.whatsapp = digits(s.whatsapp).replace(/^\+/, "");
    if (filled(s.email)) out.email = s.email.trim();
    if (filled(s.instagram)) out.instagram = s.instagram.trim();
    return out;
};

// ---------------------------------------------------------------------------
// Reviews, cover-ups
// ---------------------------------------------------------------------------
const cleanReviews = (list = []) =>
    (list || []).filter((r) => r && filled(r.reviewer) && filled(r.comment));

// a before/after photo pair, or a video of the finished cover-up
const cleanCoverUps = (list = []) =>
    (list || [])
        .filter(
            (c) =>
                c &&
                ((c.before && c.before.asset && c.after && c.after.asset) || c.video)
        )
        .sort(byOrder);

module.exports = {
    mergeStudios,
    mergeHours,
    mergeArtists,
    mergeStyles,
    mergeFaq,
    mergeSettings,
    mergeContact,
    cleanReviews,
    cleanCoverUps,
    filled,
    slugify,
    parseTime,
};
