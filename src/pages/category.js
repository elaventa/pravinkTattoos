import React, { useEffect, useMemo, useState } from "react";
import { graphql, useStaticQuery, Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import Masonry from "react-masonry-css";
import { Helmet } from "react-helmet";
import { BsArrowRight, BsArrowsFullscreen, BsWhatsapp } from "react-icons/bs";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer";
import FloatingSocial from "../components/FloatingSocial/FloatingSocial";
import Lightbox from "../components/Lightbox";
import { useSiteContent } from "../data/useSiteContent";
import { bookingUrl, BRAND, SITE_URL } from "../data/locations";
import { isSanityImage, sanityImage } from "../utils/sanityImage";
import "../styles/index.scss";

const PAGE = 24; // photos shown before "Show more"
const norm = (t) => (t || "").trim().toLowerCase();
const slug = (t) => norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const pretty = (file) => {
    const t = file.replace(/\.\w+$/, "").replace(/-/g, " ");
    return t.charAt(0).toUpperCase() + t.slice(1);
};

// Categories that a tattoo style maps to: picked in the Studio, else by keyword
const categoriesForStyle = (style, categories) => {
    const ids = [];
    const push = (c) => c && !ids.includes(c._id) && ids.push(c._id);
    if (style.categories && style.categories.length) {
        // in the order picked in the Studio
        style.categories.forEach((t) => push(categories.find((c) => norm(c.title) === norm(t))));
    } else {
        (style.galleryMatch || []).forEach((w) =>
            categories.filter((c) => norm(c.title).includes(w)).forEach(push)
        );
    }
    return ids;
};

/**
 * Gallery: every tattoo photo on the site in one place –
 *  - Gallery photos from Sanity Studio (with their categories),
 *  - photos from Tattoo styles (shown under that style's gallery categories),
 *  - photos from each Studio and each Artist (for the studio / artist filters).
 * Duplicates are merged. Filters are kept in the address so links can be shared:
 *   /category/?style=mandala&studio=palolem&artist=prav
 */
const GalleryPage = ({ location }) => {
    const { styles, locations, artists, galleryMeta } = useSiteContent();
    const data = useStaticQuery(graphql`
        query GalleryImages {
            allSanityTattooCategory(sort: { _createdAt: ASC }) {
                nodes {
                    _id
                    title
                }
            }
            allSanityGalleryImage(sort: { _createdAt: DESC }) {
                nodes {
                    _id
                    image {
                        asset {
                            _id
                            gatsbyImageData(width: 900, placeholder: BLURRED)
                        }
                    }
                    categories {
                        _id
                    }
                }
            }
            work: allFile(
                filter: { sourceInstanceName: { eq: "images" }, relativeDirectory: { eq: "branch-work" } }
            ) {
                nodes {
                    base
                    childImageSharp {
                        gatsbyImageData(width: 900, placeholder: BLURRED)
                    }
                }
            }
        }
    `);
    const categories = data.allSanityTattooCategory.nodes;

    // ---- Build one list of photos, merging duplicates ----
    const photos = useMemo(() => {
        const localByName = Object.fromEntries(data.work.nodes.map((n) => [n.base, n]));
        const pool = new Map();
        const add = (key, make, tags) => {
            if (!key) return;
            let p = pool.get(key);
            if (!p) {
                const base = make();
                if (!base || !base.image) return;
                p = { key, cats: new Set(), studios: new Set(), artists: new Set(), ...base };
                pool.set(key, p);
            } else if (!p.alt && tags.alt) {
                p.alt = tags.alt;
            }
            (tags.cats || []).forEach((c) => p.cats.add(c));
            if (tags.studio) p.studios.add(tags.studio);
            if (tags.artist) p.artists.add(tags.artist);
        };
        // a photo that's either a file name (built-in) or a Sanity image
        const addPhoto = (item, tags) => {
            if (typeof item === "string") {
                add(item, () => localByName[item] && { image: getImage(localByName[item].childImageSharp), alt: pretty(item) }, tags);
            } else if (isSanityImage(item)) {
                add(item.asset._id, () => ({ image: sanityImage(item, { width: 900 }), alt: item.alt || "" }), {
                    ...tags,
                    alt: item.alt,
                });
            }
        };

        // 1. Gallery photos (newest first)
        data.allSanityGalleryImage.nodes.forEach((n) => {
            if (!n.image || !n.image.asset) return;
            const meta = galleryMeta[n._id] || {};
            add(
                n.image.asset._id || n._id,
                () => ({ image: getImage(n.image.asset), alt: meta.alt || "" }),
                {
                    cats: (n.categories || []).map((c) => c._id),
                    studio: meta.studio,
                    artist: meta.artist,
                    alt: meta.alt,
                }
            );
        });
        // 2. Tattoo style photos
        styles.forEach((s) => {
            const cats = categoriesForStyle(s, categories);
            (s.images || []).forEach((item) => addPhoto(item, { cats }));
        });
        // 3. Studio photos
        locations.forEach((l) => (l.work || []).forEach((item) => addPhoto(item, { studio: l.slug })));
        // 4. Artist photos
        artists.forEach((a) => a.name && (a.work || []).forEach((item) => addPhoto(item, { artist: a.name })));

        return [...pool.values()];
    }, [data, styles, locations, artists, galleryMeta, categories]);

    // ---- Filters ----
    const [cat, setCat] = useState("all");
    const [studio, setStudio] = useState("all");
    const [artist, setArtist] = useState("all");
    const [shown, setShown] = useState(PAGE);
    const [lightbox, setLightbox] = useState(-1);

    const catCount = (id) => photos.filter((p) => id === "all" || p.cats.has(id)).length;
    const visibleCats = categories.filter((c) => catCount(c._id) > 0);
    const studioOptions = locations.filter((l) => photos.some((p) => p.studios.has(l.slug)));
    const artistOptions = [...new Set(photos.flatMap((p) => [...p.artists]))].sort();

    // Read filters from the address (browser only, after first render)
    useEffect(() => {
        const q = new URLSearchParams(location?.search || "");
        const styleParam = norm(q.get("style") || q.get("category"));
        if (styleParam) {
            const style = styles.find((s) => s.short === styleParam || s.slug === styleParam);
            const byStyle = style ? categoriesForStyle(style, categories).find((id) => catCount(id) > 0) : null;
            const byName = categories.find((c) => slug(c.title) === styleParam || norm(c.title).includes(styleParam));
            const id = byStyle || (byName && byName._id);
            if (id) setCat(id);
        }
        if (q.get("studio")) setStudio(q.get("studio"));
        if (q.get("artist")) {
            const a = artistOptions.find((n) => slug(n) === slug(q.get("artist")));
            if (a) setArtist(a);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location?.search]);

    // Keep the address in step, so a filtered view can be shared
    useEffect(() => {
        if (typeof window === "undefined") return;
        const q = new URLSearchParams();
        const c = categories.find((x) => x._id === cat);
        if (c) q.set("style", slug(c.title));
        if (studio !== "all") q.set("studio", studio);
        if (artist !== "all") q.set("artist", slug(artist));
        const url = `${window.location.pathname}${q.toString() ? `?${q}` : ""}`;
        window.history.replaceState(window.history.state, "", url);
        setShown(PAGE);
    }, [cat, studio, artist, categories]);

    const filtered = photos.filter(
        (p) =>
            (cat === "all" || p.cats.has(cat)) &&
            (studio === "all" || p.studios.has(studio)) &&
            (artist === "all" || p.artists.has(artist))
    );
    const page = filtered.slice(0, shown);

    const catTitle = (categories.find((c) => c._id === cat)?.title || "").trim();
    const studioName = (s) => (locations.find((l) => l.slug === s) || {}).shortName;
    const describe = (p) => {
        // no description yet → the photo's own category, e.g. "Mandala Tattoo"
        const ownCat = categories.find((c) => p.cats.has(c._id));
        const what = p.alt || (ownCat ? ownCat.title.trim() : catTitle || "Tattoo");
        const who = [...p.artists][0];
        const where = studioName([...p.studios][0]);
        return { what, meta: [who && `by ${who}`, where].filter(Boolean).join(" · ") };
    };
    const items = page.map((p) => {
        const d = describe(p);
        return {
            image: p.image,
            alt: `${d.what}${d.meta ? ` ${d.meta}` : ""} – ${BRAND}, Goa`,
            caption: d.what,
            meta: d.meta,
        };
    });

    const totalStudios = locations.length;
    const ChipCount = ({ n }) => <span className="chipCount">{n}</span>;

    return (
        <>
            <Helmet title="Tattoo Gallery | Prav Ink Tattoos, Goa">
                <meta
                    name="description"
                    content="Browse fine-line, dot-work, black & grey and colour tattoos by Prav Ink Tattoos – three studios in Palolem & Agonda, South Goa."
                />
                <link rel="canonical" href={`${SITE_URL}/category/`} />
            </Helmet>
            <Navbar />
            <section className="categoryGallery">
                <header className="sectionHead center galleryHead">
                    <p className="eyebrow">Real art · Real stories</p>
                    <h1 className="display">
                        Our Tattoo <em>Gallery</em>
                    </h1>
                    <span className="rule" />
                    <p className="lede">
                        {photos.length} tattoos from our {totalStudios} studios in Palolem &amp; Agonda.
                        Tap any photo to see it full screen.
                    </p>
                </header>

                <div className="galleryFilters">
                    <div className="tabsWrapper">
                        <div className="tabs" role="tablist" aria-label="Tattoo style">
                            <button
                                role="tab"
                                aria-selected={cat === "all"}
                                className={`tabBtn ${cat === "all" ? "active" : ""}`}
                                onClick={() => setCat("all")}
                            >
                                All <ChipCount n={photos.length} />
                            </button>
                            {visibleCats.map((c) => (
                                <button
                                    key={c._id}
                                    role="tab"
                                    aria-selected={cat === c._id}
                                    className={`tabBtn ${cat === c._id ? "active" : ""}`}
                                    onClick={() => setCat(c._id)}
                                >
                                    {c.title.trim()} <ChipCount n={catCount(c._id)} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {(studioOptions.length > 1 || artistOptions.length > 1) && (
                        <div className="subFilters">
                            {studioOptions.length > 1 && (
                                <div className="pills" role="group" aria-label="Studio">
                                    <button
                                        type="button"
                                        className={`pill ${studio === "all" ? "on" : ""}`}
                                        aria-pressed={studio === "all"}
                                        onClick={() => setStudio("all")}
                                    >
                                        All studios
                                    </button>
                                    {studioOptions.map((l) => (
                                        <button
                                            key={l.slug}
                                            type="button"
                                            className={`pill ${studio === l.slug ? "on" : ""}`}
                                            aria-pressed={studio === l.slug}
                                            onClick={() => setStudio(l.slug)}
                                        >
                                            {l.shortName}
                                        </button>
                                    ))}
                                </div>
                            )}
                            {artistOptions.length > 1 && (
                                <label className="artistSelect">
                                    <span>Artist</span>
                                    <select value={artist} onChange={(e) => setArtist(e.target.value)}>
                                        <option value="all">Everyone</option>
                                        {artistOptions.map((n) => (
                                            <option key={n} value={n}>
                                                {n}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            )}
                        </div>
                    )}
                </div>

                <p className="resultCount" aria-live="polite">
                    {filtered.length === photos.length
                        ? `Showing all ${photos.length} photos`
                        : `${filtered.length} photo${filtered.length === 1 ? "" : "s"}`}
                    {(cat !== "all" || studio !== "all" || artist !== "all") && (
                        <button
                            type="button"
                            className="clearFilters"
                            onClick={() => {
                                setCat("all");
                                setStudio("all");
                                setArtist("all");
                            }}
                        >
                            Clear filters
                        </button>
                    )}
                </p>

                <Masonry
                    key={`${cat}|${studio}|${artist}`}
                    breakpointCols={{ default: 4, 1200: 3, 800: 2, 500: 2 }}
                    className="my-masonry-grid"
                    columnClassName="my-masonry-grid_column"
                >
                    {page.map((p, idx) => (
                        <button
                            type="button"
                            className="galleryCard frame"
                            key={p.key}
                            style={{ animationDelay: `${Math.min(idx, 12) * 40}ms` }}
                            onClick={() => setLightbox(idx)}
                            aria-label={`Open photo ${idx + 1} full screen: ${items[idx].caption}`}
                        >
                            <GatsbyImage image={p.image} alt={items[idx].alt} className="tattooImg" />
                            <span className="cardCaption" aria-hidden="true">
                                <span className="what">{items[idx].caption}</span>
                                {items[idx].meta && <span className="meta">{items[idx].meta}</span>}
                            </span>
                            <span className="zoom" aria-hidden="true">
                                <BsArrowsFullscreen />
                            </span>
                        </button>
                    ))}
                </Masonry>

                {filtered.length === 0 && (
                    <p className="emptyNote">
                        No photos match these filters yet.{" "}
                        <button
                            type="button"
                            className="textLink"
                            onClick={() => {
                                setStudio("all");
                                setArtist("all");
                            }}
                        >
                            Show all studios
                        </button>
                    </p>
                )}

                {filtered.length > shown && (
                    <div className="moreWrap">
                        <button type="button" className="btn" onClick={() => setShown((n) => n + PAGE)}>
                            Show more <span className="moreLeft">({filtered.length - shown} more)</span>
                        </button>
                    </div>
                )}
            </section>

            <section className="galleryCta">
                <div className="inner">
                    <p className="eyebrow">Your idea, our hands</p>
                    <h2 className="display">
                        Seen something <em>you love?</em>
                    </h2>
                    <span className="rule" />
                    <p className="lede">
                        Send us a screenshot on WhatsApp – we'll design something that's
                        yours, never a copy.
                    </p>
                    <div className="actions">
                        <a
                            href={bookingUrl("Hi Prav Ink Tattoos! I saw a tattoo in your gallery that I love – here's a screenshot:")}
                            target="_blank"
                            rel="noreferrer"
                            className="btn light"
                        >
                            <BsWhatsapp /> Send it on WhatsApp
                        </a>
                        <Link to="/#contact" className="textLink light">
                            Plan your tattoo <BsArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {lightbox > -1 && (
                <Lightbox
                    items={items}
                    index={lightbox}
                    onIndex={setLightbox}
                    onClose={() => setLightbox(-1)}
                    label={catTitle || "Gallery"}
                    bookHref={(item) =>
                        bookingUrl(
                            `Hi Prav Ink Tattoos! I saw this in your gallery – "${item.caption}"${item.meta ? ` (${item.meta})` : ""} – and I'd like something similar.`
                        )
                    }
                />
            )}
            <Footer />
            <FloatingSocial />
        </>
    );
};

export default GalleryPage;
