import React from "react";
import { Link, graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { Helmet } from "react-helmet";
import { BsArrowRight, BsInstagram, BsWhatsapp } from "react-icons/bs";
import { resolvePhoto, sanityImage, sanityImageUrl, hotspotPosition } from "../utils/sanityImage";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer";
import FloatingSocial from "../components/FloatingSocial/FloatingSocial";
import { useSiteContent, artistSlug } from "../data/useSiteContent";
import { BRAND, SITE_URL, bookingUrl } from "../data/locations";
import "../styles/index.scss";

/** One artist: /artists/<name>/ – created for every artist with a name (gatsby-node.js) */
const ArtistPage = ({ pageContext }) => {
    const { artists, styles } = useSiteContent();
    const a = artists.find((x) => x.key === pageContext.key);

    const data = useStaticQuery(graphql`
        query ArtistPageImages {
            artists: allFile(
                filter: { sourceInstanceName: { eq: "images" }, relativeDirectory: { eq: "artists" } }
            ) {
                nodes {
                    base
                    childImageSharp {
                        gatsbyImageData(width: 900, placeholder: BLURRED)
                    }
                }
            }
            work: allFile(
                filter: { sourceInstanceName: { eq: "images" }, relativeDirectory: { eq: "branch-work" } }
            ) {
                nodes {
                    base
                    childImageSharp {
                        gatsbyImageData(width: 600, placeholder: BLURRED)
                    }
                }
            }
        }
    `);
    // Photo + work: uploaded in the Studio, else the built-in files
    const localPhoto = data.artists.nodes.find((n) => n.base === a.file);
    const photo = a.photo
        ? { image: sanityImage(a.photo, { width: 900, aspectRatio: 2 / 3 }), position: hotspotPosition(a.photo, "50% 30%") }
        : localPhoto && { image: getImage(localPhoto.childImageSharp), position: "50% 30%" };
    const workByName = Object.fromEntries(data.work.nodes.map((n) => [n.base, n]));
    const work = (a.work || []).map((item) => resolvePhoto(item, workByName, { width: 700, aspectRatio: 4 / 5 })).filter(Boolean);
    const others = artists.filter((x) => x.key !== a.key);

    const url = `${SITE_URL}/artists/${artistSlug(a)}/`;
    const title = `${a.name} – ${a.role} | ${BRAND}, Goa`;
    const description = a.about || `${a.name}, tattoo artist at ${BRAND} in Palolem & Agonda, South Goa. ${a.styles}.`;
    const schema = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: a.name,
        jobTitle: a.role.replace("·", "&"),
        worksFor: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: BRAND },
        url,
        ...(a.instagram ? { sameAs: [a.instagram] } : {}),
    };

    return (
        <>
            <Helmet title={title} htmlAttributes={{ lang: "en" }}>
                <meta name="description" content={description} />
                <link rel="canonical" href={url} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                {a.photo && <meta property="og:image" content={sanityImageUrl(a.photo, 1200)} />}
                <script type="application/ld+json">{JSON.stringify(schema)}</script>
            </Helmet>
            <Navbar />
            <main className="artistPage">
                <section className="apHero">
                    {photo && (
                        <div className="apPhoto frame">
                            <GatsbyImage
                                image={photo.image}
                                alt={`${a.name}, tattoo artist at ${BRAND}`}
                                objectPosition={photo.position}
                            />
                        </div>
                    )}
                    <div className="apText">
                        <p className="eyebrow">{a.role}</p>
                        <h1 className="display">{a.name}</h1>
                        <span className="rule" />
                        <p className="styles">{a.styles}</p>
                        {a.years && (
                            <p className="years">
                                <strong>{a.years}</strong> years of experience
                            </p>
                        )}
                        {a.about && <p className="lede">{a.about}</p>}
                        <div className="actions">
                            <a
                                href={bookingUrl(`Hi ${BRAND}! I'd like to book a tattoo with ${a.name}.`)}
                                target="_blank"
                                rel="noreferrer"
                                className="btn"
                            >
                                <BsWhatsapp /> Book with {a.name}
                            </a>
                            {a.instagram && (
                                <a href={a.instagram} target="_blank" rel="noreferrer" className="textLink">
                                    <BsInstagram /> Instagram
                                </a>
                            )}
                            <Link to="/portfolio" className="textLink">
                                The whole team <BsArrowRight />
                            </Link>
                        </div>
                    </div>
                </section>

                {work.length > 0 && (
                    <section className="apWork">
                        <p className="eyebrow">Work by {a.name}</p>
                        <ul className="spGrid">
                            {work.map((p) => (
                                <li key={p.key} className="frame">
                                    <GatsbyImage
                                        image={p.image}
                                        alt={`${p.alt ? p.alt + " – tattoo" : "Tattoo"} by ${a.name} at ${BRAND}`}
                                        className="spImg"
                                        objectPosition={p.position}
                                    />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <section className="spOthers">
                    <p className="eyebrow">Styles we tattoo</p>
                    <ul>
                        {styles.map((s) => (
                            <li key={s.slug}>
                                <Link to={`/tattoos/${s.slug}/`}>{s.title}</Link>
                            </li>
                        ))}
                    </ul>
                    {others.some((o) => o.name) && (
                        <>
                            <p className="eyebrow" style={{ marginTop: 30 }}>
                                Other artists
                            </p>
                            <ul>
                                {others
                                    .filter((o) => o.name)
                                    .map((o) => (
                                        <li key={o.key}>
                                            <Link to={`/artists/${artistSlug(o)}/`}>{o.name}</Link>
                                        </li>
                                    ))}
                            </ul>
                        </>
                    )}
                </section>
            </main>
            <Footer />
            <FloatingSocial />
        </>
    );
};

export default ArtistPage;
