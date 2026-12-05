import React, { useState } from "react";
import { Link, graphql, useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import { resolvePhoto, sanityImageUrl } from "../utils/sanityImage";
import { Helmet } from "react-helmet";
import { BsArrowRight, BsWhatsapp } from "react-icons/bs";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer";
import FloatingSocial from "../components/FloatingSocial/FloatingSocial";
import Faq from "../components/Faq";
import Lightbox from "../components/Lightbox";
import { useSiteContent } from "../data/useSiteContent";
import { BRAND, SITE_URL, bookingUrl } from "../data/locations";
import "../styles/index.scss";

/** Landing page for one tattoo style: /tattoos/<slug>/ (see gatsby-node.js) */
const StylePage = ({ pageContext }) => {
    const { styles, locations } = useSiteContent();
    const style = styles.find((s) => s.slug === pageContext.slug);
    const [lightbox, setLightbox] = useState(-1);

    const data = useStaticQuery(graphql`
        query StylePageImages {
            allFile(
                filter: {
                    sourceInstanceName: { eq: "images" }
                    relativeDirectory: { eq: "branch-work" }
                }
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
    const byName = Object.fromEntries(data.allFile.nodes.map((n) => [n.base, n]));
    // Uploaded in the Studio (Tattoo styles → Photos), else built-in files.
    // Shown whole in their own shape: the posters carry text, so no cropping.
    const photos = style.images
        .map((item) => resolvePhoto(item, byName, { width: 900 }))
        .filter(Boolean)
        .map((p) => ({ ...p, alt: `${style.title} by ${BRAND} in Goa${p.alt ? " – " + p.alt : ""}` }));

    const url = `${SITE_URL}/tattoos/${style.slug}/`;
    const title = `${style.h1} | ${BRAND} – Palolem & Agonda`;
    const book = bookingUrl(`Hi ${BRAND}! I'm interested in a ${style.title.toLowerCase()} tattoo.`);
    const others = styles.filter((s) => s.slug !== style.slug);

    const schema = {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: style.title,
        name: style.h1,
        description: style.metaDescription,
        url,
        areaServed: "South Goa, India",
        provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: BRAND },
    };

    return (
        <>
            <Helmet title={title} htmlAttributes={{ lang: "en" }}>
                <meta name="description" content={style.metaDescription} />
                <link rel="canonical" href={url} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={style.metaDescription} />
                <meta property="og:url" content={url} />
                {style.tile && typeof style.tile === "object" && (
                    <meta property="og:image" content={sanityImageUrl(style.tile, 1200)} />
                )}
                <script type="application/ld+json">{JSON.stringify(schema)}</script>
            </Helmet>
            <Navbar />

            <main className="stylePage">
                <header className="spHero">
                    <nav className="crumbs" aria-label="Breadcrumb">
                        <Link to="/">Home</Link> <span>/</span> <Link to="/#portfolio">Tattoo styles</Link>{" "}
                        <span>/</span> {style.title}
                    </nav>
                    <h1 className="display">{style.h1}</h1>
                    <span className="rule" />
                    {style.intro.map((p) => (
                        <p className="lede" key={p}>
                            {p}
                        </p>
                    ))}
                    <div className="actions">
                        <a href={book} target="_blank" rel="noreferrer" className="btn">
                            <BsWhatsapp /> Plan your {style.title.toLowerCase().replace(/ tattoos?$/, "")} tattoo
                        </a>
                        <Link to={`/category?style=${style.short}`} className="textLink">
                            More in the gallery <BsArrowRight />
                        </Link>
                    </div>
                </header>

                <section className="spWork">
                    <ul className={`spGrid n${Math.min(photos.length, 5)}`}>
                        {photos.map((p, i) => (
                            <li key={i}>
                                <button
                                    type="button"
                                    className="frame"
                                    onClick={() => setLightbox(i)}
                                    aria-label={`Open photo ${i + 1} full screen`}
                                >
                                    <GatsbyImage image={p.image} alt={p.alt} className="spImg" objectFit="contain" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="spGood">
                    <div>
                        <p className="eyebrow">Popular choices</p>
                        <h2 className="display">
                            Great <em>for</em>
                        </h2>
                        <span className="rule" />
                    </div>
                    <ul>
                        {style.good.map((g, i) => (
                            <li key={g}>
                                <span className="num">0{i + 1}</span> {g}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="spStudios">
                    <p className="eyebrow">Get it done at</p>
                    <h2 className="display">
                        Three studios <em>in South Goa</em>
                    </h2>
                    <span className="rule" />
                    <ul>
                        {locations.map((l) => (
                            <li key={l.slug}>
                                <Link to={`/${l.slug}/`}>
                                    <span className="name">{l.shortName}</span>
                                    <span className="tag">{l.badge}</span>
                                    <BsArrowRight />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>

            <Faq limit={5} />

            <section className="spOthers">
                <p className="eyebrow">Explore other styles</p>
                <ul>
                    {others.map((s) => (
                        <li key={s.slug}>
                            <Link to={`/tattoos/${s.slug}/`}>{s.title}</Link>
                        </li>
                    ))}
                </ul>
            </section>

            {lightbox > -1 && (
                <Lightbox
                    items={photos}
                    index={lightbox}
                    onIndex={setLightbox}
                    onClose={() => setLightbox(-1)}
                    label={style.title}
                    bookHref={book}
                />
            )}
            <Footer />
            <FloatingSocial />
        </>
    );
};

export default StylePage;
