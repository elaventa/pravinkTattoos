import React from "react";
import { Link, graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, StaticImage, getImage } from "gatsby-plugin-image";
import { BsArrowRight, BsWhatsapp } from "react-icons/bs";
import { IoLocationOutline, IoNavigateOutline } from "react-icons/io5";
import { bookingUrl } from "../data/locations";
import { useSiteContent } from "../data/useSiteContent";
import OpenStatus from "./OpenStatus";
import { sanityImage, hotspotPosition } from "../utils/sanityImage";

// Home-page section listing all three studios. Rendered on the server,
// so search engines and AI crawlers can read it (unlike the JS-only slider).
// Storefront photos: src/images/studio-fronts/<slug>.jpg (optional).
// Where the sign sits in each (portrait) storefront photo, so the
// landscape card crop keeps the signboard and the door in view.
export const FRONT_FOCUS = {
    palolem: "50% 33%",
    "palolem-agonda": "50% 13%",
    "agonda-beach": "50% 44%",
};

const Studios = () => {
    const { locations, hours } = useSiteContent();
    const data = useStaticQuery(graphql`
        query StudioFronts {
            allFile(
                filter: {
                    sourceInstanceName: { eq: "images" }
                    relativeDirectory: { eq: "studio-fronts" }
                    extension: { regex: "/jpe?g|png|webp/" }
                }
            ) {
                nodes {
                    name
                    childImageSharp {
                        gatsbyImageData(width: 700, placeholder: BLURRED)
                    }
                }
            }
        }
    `);
    const fronts = Object.fromEntries(
        data.allFile.nodes.map((n) => [n.name, n.childImageSharp])
    );

    return (
        <section id="studios" className="studios poster">
            <StaticImage
                src="../images/decor/mountains.png"
                alt=""
                aria-hidden="true"
                placeholder="none"
                className="decor decorMountains"
            />
            <div className="inner">
                <p className="eyebrow">Our studios · South Goa</p>
                <h2 className="display">
                    Visit Our Studios
                    <br />
                    <em>in South Goa</em>
                </h2>
                <span className="rule" />
                <p className="lede">
                    Our main studio on Palolem Beach, our premium studio on the
                    Palolem–Agonda road, and our newest studio on Agonda Beach.
                    Same artists, same standards.
                </p>

                <div className="cards">
                    {locations.map((loc, i) => {
                        // Storefront: uploaded in the Studio, else src/images/studio-fronts
                        const photo = loc.storefront
                            ? sanityImage(loc.storefront, { width: 700 })
                            : fronts[loc.slug] && getImage(fronts[loc.slug]);
                        const focus = loc.storefront
                            ? hotspotPosition(loc.storefront, "50% 40%")
                            : FRONT_FOCUS[loc.slug] || "50% 40%";
                        return (
                            <article key={loc.slug} className={`studioCard${photo ? " hasPhoto" : ""}`} data-studio={loc.slug}>
                                {photo && (
                                    <Link to={`/${loc.slug}/`} className="cardPhoto" tabIndex={-1}>
                                        <GatsbyImage
                                            image={photo}
                                            alt={`${loc.name} storefront`}
                                            objectPosition={focus}
                                        />
                                    </Link>
                                )}
                                <span className="num">0{i + 1}</span>
                                <span className="eyebrow">{loc.badge}</span>
                                <OpenStatus hours={hours[loc.slug]} />
                                <h3>
                                    <Link to={`/${loc.slug}/`}>{loc.shortName}</Link>
                                </h3>
                                <span className="rule" />
                                <p className="where">
                                    <IoLocationOutline />
                                    {loc.addressLines
                                        ? loc.addressLines.join(", ")
                                        : `${loc.locality}, Goa`}
                                </p>
                                <p>{loc.tagline}</p>
                                {loc.google && (
                                    <a
                                        className="googleRating"
                                        href={loc.google.url}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <span className="stars" aria-hidden="true">★</span>
                                        <strong>{loc.google.rating.toFixed(1)}</strong>
                                        <span>· {loc.google.count} Google reviews</span>
                                    </a>
                                )}
                                <div className="cardActions">
                                    <a
                                        href={
                                            loc.mapUrl ||
                                            bookingUrl(
                                                `Hi! Please share the location of your ${loc.shortName} studio.`
                                            )
                                        }
                                        target="_blank"
                                        rel="noreferrer"
                                        className="miniBtn"
                                    >
                                        <IoNavigateOutline /> Get Directions
                                    </a>
                                    <a
                                        href={bookingUrl(
                                            `Hi Prav Ink Tattoos! I'd like to book a tattoo at your ${loc.shortName} studio.`
                                        )}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="miniBtn solid"
                                    >
                                        <BsWhatsapp /> Book Now
                                    </a>
                                </div>
                                <Link to={`/${loc.slug}/`} className="go">
                                    Visit studio page <BsArrowRight />
                                </Link>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Studios;
