import React, { useState } from "react";
import { Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { BsArrowRight, BsWhatsapp } from "react-icons/bs";
import { ARTISTS, BRAND } from "../../data/locations";

const WA_NUMBER = "919921209571";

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
const ArtistShowcase = ({ photos, studio }) => {
    const byName = Object.fromEntries(photos.map((n) => [n.base, n]));
    const artists = ARTISTS.filter((a) => byName[a.file]);
    const [active, setActive] = useState(0);

    return (
        <div className="artistShowcase">
            <div
                className="artistTrack"
                role="list"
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
                            role="listitem"
                            key={a.file}
                            className={`artistPanel ${isActive ? "active" : ""}`}
                            onMouseEnter={() => setActive(i)}
                            onFocus={() => setActive(i)}
                            onClick={() => setActive(i)}
                            tabIndex={0}
                            aria-expanded={isActive}
                        >
                            <div className="artistPhoto">
                                <GatsbyImage
                                    image={getImage(byName[a.file].childImageSharp)}
                                    alt={`${a.name || "Tattoo artist"} at ${BRAND}`}
                                    className="artistImg"
                                    objectPosition="50% 35%"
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
                            </div>
                        </article>
                    );
                })}
            </div>

            <div className="artistFooter">
                <div className="dots" aria-hidden="true">
                    {artists.map((a, i) => (
                        <span key={a.file} className={i === active ? "on" : ""} />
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
