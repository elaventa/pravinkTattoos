import React, { useState } from "react";
import { Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { sanityImage, hotspotPosition } from "../../utils/sanityImage";
import { BsArrowRight, BsWhatsapp } from "react-icons/bs";
import { BRAND, WHATSAPP_NUMBER } from "../../data/locations";
import { useSiteContent, artistSlug } from "../../data/useSiteContent";

const WA_NUMBER = WHATSAPP_NUMBER;

const bookingLink = (artist, studio) => {
    const who = artist.name ? ` with ${artist.name}` : "";
    const where = studio ? ` at your ${studio} studio` : "";
    const text = `Hi Prav Ink Tattoos! I'd like to book a tattoo${who}${where}.`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
};

/**
 * Expanding artist gallery.
 * Desktop: tall photo strips side by side; hovering / clicking one opens it to
 * show the full poster and the artist's details.
 * Phones: swipeable cards.
 *
 * `photos` = File nodes from src/images/artists (with childImageSharp).
 */
const ArtistShowcase = ({ photos, studio, studioSlug }) => {
    const { artists: ARTISTS } = useSiteContent();
    const byName = Object.fromEntries(photos.map((n) => [n.base, n]));
    // Photo uploaded in the Studio, else src/images/artists/<file>
    const photoOf = (a) =>
        a.photo
            ? { image: sanityImage(a.photo, { width: 800, aspectRatio: 2 / 3 }), position: hotspotPosition(a.photo, "50% 35%") }
            : byName[a.file] && { image: getImage(byName[a.file].childImageSharp), position: "50% 35%" };
    // On a studio page, only artists who work there (none ticked = everywhere)
    const artists = ARTISTS.filter(
        (a) =>
            photoOf(a) &&
            (!studioSlug || !a.studios || !a.studios.length || a.studios.includes(studioSlug))
    );
    const [active, setActive] = useState(0);

    return (
        <div className="artistShowcase">
            <div
                className="artistTrack"
                onScroll={(e) => {
                    // phones: keep the dots in sync while swiping
                    const el = e.currentTarget;
                    const card = el.firstElementChild;
                    if (!card || el.scrollWidth <= el.clientWidth + 4) return;
                    const i = Math.round(el.scrollLeft / (card.offsetWidth + 16));
                    if (i !== active) setActive(Math.min(i, artists.length - 1));
                }}
            >
                {artists.map((a, i) => {
                    const isActive = i === active;
                    const label = a.name || a.role;
                    return (
                        <article
                            key={a.key}
                            className={`artistPanel ${isActive ? "active" : ""}`}
                            onMouseEnter={() => setActive(i)}
                            onFocus={() => setActive(i)}
                            onClick={() => setActive(i)}
                            tabIndex={0}
                            aria-expanded={isActive}
                        >
                            <div className="artistPhoto">
                                <GatsbyImage
                                    image={photoOf(a).image}
                                    alt={`${a.name || "Tattoo artist"} at ${BRAND}`}
                                    className="artistImg"
                                    objectPosition={photoOf(a).position}
                                />
                                <span className="artistShade" />
                            </div>

                            {/* Collapsed label (desktop) */}
                            <div className="artistTab" aria-hidden={isActive}>
                                <span className="num">0{i + 1}</span>
                                <span className="tabName">{label}</span>
                            </div>

                            {/* Details (shown when open, always on phones) */}
                            <div className="artistInfo">
                                <p className="eyebrow">
                                    <span className="num">0{i + 1}</span>
                                    {a.role}
                                </p>
                                <h3 className="artistName">
                                    {a.name || (
                                        <>
                                            Resident <em>Artist</em>
                                        </>
                                    )}
                                </h3>
                                <span className="rule" />
                                <p className="styles">{a.styles}</p>
                                {a.years && (
                                    <p className="years">
                                        <strong>{a.years}</strong> years of experience
                                    </p>
                                )}
                                {a.about && <p className="artistBio">{a.about}</p>}
                                <a
                                    href={bookingLink(a, studio)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <BsWhatsapp /> Book
                                    {a.name ? ` with ${a.name}` : " a session"}
                                </a>
                                {artistSlug(a) && (
                                    <Link
                                        to={`/artists/${artistSlug(a)}/`}
                                        className="textLink artistPageLink"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        View {a.name}'s page <BsArrowRight />
                                    </Link>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>

            <div className="artistFooter">
                <div className="dots" aria-hidden="true">
                    {artists.map((a, i) => (
                        <span key={a.key} className={i === active ? "on" : ""} />
                    ))}
                </div>
                <Link to="/portfolio" className="textLink">
                    Meet the whole team <BsArrowRight />
                </Link>
            </div>
        </div>
    );
};

export default ArtistShowcase;
