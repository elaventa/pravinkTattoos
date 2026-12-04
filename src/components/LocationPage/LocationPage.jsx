import React, { useState } from "react";
import { Link, graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage, StaticImage } from "gatsby-plugin-image";
import { resolvePhoto, sanityImage, hotspotPosition } from "../../utils/sanityImage";
import { Helmet } from "react-helmet";
import { BsArrowRight, BsArrowUpRight, BsTelephone, BsWhatsapp } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer";
import FloatingSocial from "../FloatingSocial/FloatingSocial";
import ArtistShowcase from "../ArtistShowcase/ArtistShowcase";
import { useSiteContent } from "../../data/useSiteContent";
import OpenStatus from "../OpenStatus";
import Lightbox from "../Lightbox";
import {
    BRAND,
    PHONE,
    PHONE_DISPLAY,
    WHATSAPP,
    SERVICES,
    altFromFile,
    locationSchema,
    locationUrl,
} from "../../data/locations";
import ogImg from "../../images/ogImage.png";
import "../../styles/index.scss";

// "lord-shiva-tattoo.jpg" -> "Lord Shiva"
const captionFromFile = (file) =>
    file
        .replace(/\.(jpe?g|png)$/i, "")
        .replace(/-?tattoo-?/i, " ")
        .replace(/-/g, " ")
        .trim()
        .replace(/\b\w/g, (c) => c.toUpperCase());

// "Palolem–Agonda Road" -> ["Palolem–Agonda", "Road"]
const splitName = (name) => {
    const i = name.lastIndexOf(" ");
    return i === -1 ? [name, ""] : [name.slice(0, i), name.slice(i + 1)];
};

const SectionHead = ({ eyebrow, title }) => (
    <header className="sectionHead">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display">{title}</h2>
        <span className="rule" />
    </header>
);

// "Inside the studio" – interior photos uploaded in Sanity Studio (Studios →
// Photos → Inside the studio). Hidden until there are some.
const Interior = ({ loc }) => {
    const [open, setOpen] = useState(-1);
    const photos = (loc.interior || [])
        .filter((p) => p && p.asset)
        .map((p, i) => ({
            key: p.asset._id + i,
            image: sanityImage(p, { width: i === 0 ? 1200 : 700, aspectRatio: i === 0 ? 4 / 3 : 1 }),
            full: sanityImage(p, { width: 1600 }),
            position: hotspotPosition(p),
            caption: p.alt || "",
            alt: `${p.alt || "Inside the studio"} – ${loc.name}`,
        }));
    if (!photos.length) return null;
    return (
        <section className="locInterior">
            <SectionHead eyebrow="Inside the studio" title="Step Inside" />
            <p className="lede narrow">
                Clean, calm and air-conditioned – take a look around our{" "}
                {loc.shortName} studio before you visit.
            </p>
            <ul className={`interiorGrid count${Math.min(photos.length, 5)}`}>
                {photos.map((p, i) => (
                    <li key={p.key}>
                        <button
                            type="button"
                            className="frame"
                            onClick={() => setOpen(i)}
                            aria-label={`Open photo ${i + 1} full screen${p.caption ? `: ${p.caption}` : ""}`}
                        >
                            <GatsbyImage image={p.image} alt={p.alt} objectPosition={p.position} className="intImg" />
                            {p.caption && <span className="intCaption">{p.caption}</span>}
                        </button>
                    </li>
                ))}
            </ul>
            {open > -1 && (
                <Lightbox
                    items={photos.map((p) => ({ image: p.full, alt: p.alt, caption: p.caption }))}
                    index={open}
                    onIndex={setOpen}
                    onClose={() => setOpen(-1)}
                    label={`${loc.shortName} studio`}
                />
            )}
        </section>
    );
};

const LocationPage = ({ slug }) => {
    const { locations, hours, founder, years } = useSiteContent();
    const loc = locations.find((l) => l.slug === slug);
    const others = locations.filter((l) => l.slug !== slug);
    const [first, second] = splitName(loc.shortName);

    const data = useStaticQuery(graphql`
        query LocationImages {
            work: allFile(
                filter: {
                    sourceInstanceName: { eq: "images" }
                    relativeDirectory: { eq: "branch-work" }
                }
            ) {
                nodes {
                    base
                    childImageSharp {
                        gatsbyImageData(width: 600, placeholder: BLURRED)
                    }
                }
            }
            fronts: allFile(
                filter: {
                    sourceInstanceName: { eq: "images" }
                    relativeDirectory: { eq: "studio-fronts" }
                    extension: { regex: "/jpe?g|png|webp/" }
                }
            ) {
                nodes {
                    name
                    childImageSharp {
                        gatsbyImageData(width: 640, placeholder: BLURRED)
                    }
                }
            }
            artists: allFile(
                filter: {
                    sourceInstanceName: { eq: "images" }
                    relativeDirectory: { eq: "artists" }
                }
                sort: { base: ASC }
            ) {
                nodes {
                    base
                    childImageSharp {
                        gatsbyImageData(width: 800, placeholder: BLURRED)
                    }
                }
            }
        }
    `);

    // Tattoo photos: uploaded in the Studio for this studio, else the
    // built-in ones from src/images/branch-work
    const byName = Object.fromEntries(data.work.nodes.map((n) => [n.base, n]));
    const work = (loc.work || [])
        .map((item) => {
            const p = resolvePhoto(item, byName, { width: 900, aspectRatio: 4 / 5 });
            if (!p) return null;
            const local = typeof item === "string";
            return {
                ...p,
                alt: local
                    ? altFromFile(item, loc.shortName)
                    : `${p.alt || "Tattoo"} by ${BRAND}, ${loc.shortName}, Goa`,
                caption: local ? captionFromFile(item) : p.alt,
            };
        })
        .filter(Boolean);
    const hero = work[0];
    const localFront = data.fronts.nodes.find((n) => n.name === slug);
    const front = loc.storefront
        ? sanityImage(loc.storefront, { width: 640 })
        : localFront && getImage(localFront.childImageSharp);

    const title = `${loc.name} | Tattoo Studio in ${loc.shortName}, South Goa`;
    const description = `${loc.tagline}. Custom fine-line, dot-work, black & grey and colour tattoos by ${BRAND} in ${loc.locality}, Goa. One of our three studios in Palolem & Agonda.`;

    return (
        <>
            <Helmet title={title} htmlAttributes={{ lang: "en" }}>
                <meta name="description" content={description} />
                <link rel="canonical" href={locationUrl(loc)} />
                <meta property="og:site_name" content={BRAND} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={locationUrl(loc)} />
                <meta property="og:image" content={ogImg} />
                <meta property="og:type" content="website" />
                <script type="application/ld+json">
                    {JSON.stringify(locationSchema(loc))}
                </script>
            </Helmet>

            <Navbar />

            <main className="locationPage poster">
                {/* Hero – laid out like the studio's posters */}
                <section className="locHero">
                    <div className="paper">
                        <StaticImage
                            src="../../images/decor/mountains.png"
                            alt=""
                            aria-hidden="true"
                            placeholder="none"
                            className="decor decorMountains"
                        />
                        <StaticImage
                            src="../../images/decor/leaves.png"
                            alt=""
                            aria-hidden="true"
                            placeholder="none"
                            className="decor decorLeaves"
                        />
                        <div className="text">
                            <p className="eyebrow">
                                {loc.badge} · Tattoo Studio, Goa
                            </p>
                            <h1 className="display">
                                {first}
                                {second && (
                                    <>
                                        <br />
                                        <em>{second}</em>
                                    </>
                                )}
                            </h1>
                            <span className="rule" />
                            <p className="lede">{loc.tagline}.</p>
                            {loc.closed && (
                                <p className="closedNotice" role="status">
                                    {loc.closed}
                                </p>
                            )}
                            <div className="actions">
                                <a href={WHATSAPP} target="_blank" rel="noreferrer">
                                    <button className="btn">
                                        <BsWhatsapp /> Book on WhatsApp
                                    </button>
                                </a>
                                <a href={`tel:${(loc.phone || PHONE).replace(/\s/g, "")}`} className="textLink">
                                    <BsTelephone /> {loc.phone || PHONE_DISPLAY}
                                </a>
                            </div>
                        </div>
                    </div>
                    {hero && (
                        <div className="photo">
                            <GatsbyImage
                                image={hero.image}
                                alt={hero.alt}
                                objectPosition={hero.position}
                                className="photoImg"
                            />
                        </div>
                    )}
                </section>

                {/* About + Visit */}
                <section className="locInfo">
                    <div className="locAbout">
                        <SectionHead eyebrow="The studio" title="About" />
                        <p className="lede">{loc.intro}</p>

                        <h3 className="smallCaps">Services</h3>
                        <ol className="services">
                            {SERVICES.map((s, i) => (
                                <li key={s}>
                                    <span className="num">0{i + 1}</span>
                                    {s}
                                </li>
                            ))}
                        </ol>
                    </div>

                    <aside className="visit">
                        <SectionHead eyebrow="Find us" title="Visit" />
                        <p className="address">
                            <IoLocationOutline className="icon" />
                            <span>
                                {loc.addressLines
                                    ? loc.addressLines.map((l, i) => (
                                          <React.Fragment key={i}>
                                              {l}
                                              <br />
                                          </React.Fragment>
                                      ))
                                    : `${loc.locality}, Goa 403702`}
                            </span>
                        </p>
                        {loc.google && (
                            <a
                                className="googleRating"
                                href={loc.google.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <span className="stars" aria-hidden="true">★</span>
                                <strong>{loc.google.rating.toFixed(1)}</strong>
                                <span>· {loc.google.count} reviews on Google</span>
                            </a>
                        )}
                        <OpenStatus hours={hours[loc.slug]} long />
                        <h3 className="smallCaps">How to find us</h3>
                        <p>{loc.directions}</p>
                        {front && (
                            <figure className="storefront frame">
                                <GatsbyImage
                                    image={front}
                                    alt={`${loc.name} storefront in ${loc.locality}`}
                                />
                                <figcaption>Look for this front</figcaption>
                            </figure>
                        )}
                        <div className="visitActions">
                            {loc.mapUrl && (
                                <a href={loc.mapUrl} target="_blank" rel="noreferrer">
                                    <button className="btn">
                                        Open in Google Maps <BsArrowUpRight />
                                    </button>
                                </a>
                            )}
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noreferrer"
                                className={loc.mapUrl ? "textLink" : ""}
                            >
                                {loc.mapUrl ? (
                                    <>
                                        Location on WhatsApp <BsArrowRight />
                                    </>
                                ) : (
                                    <button className="btn">
                                        <BsWhatsapp /> Get location on WhatsApp
                                    </button>
                                )}
                            </a>
                        </div>
                    </aside>
                </section>

                {/* Inside the studio (from Sanity, hidden when empty) */}
                <Interior loc={loc} />

                {/* Work */}
                {work.length > 1 && (
                    <section className="locWork">
                        <SectionHead eyebrow="Real art · Real stories" title="Recent Work" />
                        <div className="grid">
                            {work.slice(1).map((p) => (
                                <figure className="card" key={p.key}>
                                    <GatsbyImage image={p.image} alt={p.alt} objectPosition={p.position} />
                                    {p.caption && <figcaption>{p.caption}</figcaption>}
                                </figure>
                            ))}
                        </div>
                        <Link to="/category" className="textLink">
                            See the full gallery <BsArrowRight />
                        </Link>
                    </section>
                )}

                {/* Artists */}
                <section className="locArtists">
                    <SectionHead eyebrow="Meet the artists" title="Our Artists" />
                    <p className="lede narrow">
                        Led by {founder.name} – {years} years in fine-line,
                        delicate dot-work and black & grey realism. Message us
                        to check which artist is at {loc.shortName} on your
                        dates.
                    </p>
                    <ArtistShowcase
                        photos={data.artists.nodes}
                        studio={loc.shortName}
                        studioSlug={loc.slug}
                    />
                </section>

                {/* Other branches – internal links tie the 3 pages together */}
                <section className="locOthers">
                    <SectionHead eyebrow="Same artists · Same standards" title="Our Other Studios" />
                    <div className="cards">
                        {others.map((o) => (
                            <Link to={`/${o.slug}/`} key={o.slug} className="studioCard">
                                <span className="num">
                                    0{locations.indexOf(o) + 1}
                                </span>
                                <span className="eyebrow">{o.badge}</span>
                                <h3>{o.shortName}</h3>
                                <span className="rule" />
                                <p>{o.tagline}</p>
                                <span className="go">
                                    Visit studio <BsArrowRight />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
            <FloatingSocial />
        </>
    );
};

export default LocationPage;
