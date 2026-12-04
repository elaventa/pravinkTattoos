import React from "react";
import { Link } from "gatsby";
import { GatsbyImage, StaticImage } from "gatsby-plugin-image";
import { useSiteContent } from "../data/useSiteContent";
import { sanityImage, hotspotPosition } from "../utils/sanityImage";
import { BsArrowRight, BsWhatsapp } from "react-icons/bs";
import { WHATSAPP } from "../data/locations";

// Fine-line lotus, drawn like a flash-sheet sketch
const Lotus = () => (
    <svg
        className="lotus"
        viewBox="0 0 300 230"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        {/* centre petal */}
        <path d="M150 30c-22 30-26 70-10 108 4 9 16 9 20 0 16-38 12-78-10-108z" />
        <path d="M150 48c-10 26-12 56-3 84M150 48c10 26 12 56 3 84" />
        {/* inner petals */}
        <path d="M144 140c-30-12-52-38-58-78 28 6 50 26 62 56" />
        <path d="M156 140c30-12 52-38 58-78-28 6-50 26-62 56" />
        <path d="M100 76c10 24 26 44 44 60M200 76c-10 24-26 44-44 60" />
        {/* outer petals */}
        <path d="M140 146c-40 2-76-14-102-46 34-6 68 4 96 30" />
        <path d="M160 146c40 2 76-14 102-46-34-6-68 4-96 30" />
        <path d="M56 104c26 18 54 30 84 38M244 104c-26 18-54 30-84 38" />
        {/* base petals */}
        <path d="M150 150c-30 14-70 18-112 8 28-20 62-26 98-18" />
        <path d="M150 150c30 14 70 18 112 8-28-20-62-26-98-18" />
        {/* water lines + dots */}
        <path d="M70 178c26-6 54-8 80-8s54 2 80 8" />
        <path d="M96 192c18-4 36-5 54-5s36 1 54 5" />
        <path d="M122 205c9-2 18-2 28-2s19 0 28 2" />
        <circle cx="150" cy="18" r="1.4" fill="currentColor" />
        <circle cx="150" cy="10" r="1" fill="currentColor" />
        <circle cx="150" cy="4" r="0.7" fill="currentColor" />
    </svg>
);

const Founder = () => {
    const { founder, years } = useSiteContent();
    const first = founder.name.split(" ")[0];
    return (
        <section className="founder">
            <div className="photo">
                {founder.photo ? (
                    <GatsbyImage
                        image={sanityImage(founder.photo, { width: 900 })}
                        alt={`${founder.name}, ${founder.role.toLowerCase()} of Prav Ink Tattoos`}
                        className="photoImg"
                        objectPosition={hotspotPosition(founder.photo, "50% 20%")}
                    />
                ) : (
                    <StaticImage
                        src="../images/founder/prav.jpg"
                        alt="Prav, founder and lead tattoo artist of Prav Ink Tattoos"
                        placeholder="blurred"
                        className="photoImg"
                        objectPosition="50% 20%"
                    />
                )}
            </div>
            <div className="paper">
                <Lotus />
                <div className="text">
                    <p className="eyebrow">Meet the founder</p>
                    <h2 className="display">{founder.name}</h2>
                    <p className="role">{founder.role}</p>
                    <p className="pill">
                        <span className="dot" /> {years} Years of Tattooing Experience
                    </p>
                    <p className="lede">{founder.bio}</p>
                    <p className="signature" aria-hidden="true">
                        {first}
                    </p>
                    <div className="actions">
                        <a
                            href={`${WHATSAPP}?text=${encodeURIComponent(
                                `Hi Prav Ink Tattoos! I'd like to book a tattoo with ${first}.`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn"
                        >
                            <BsWhatsapp /> Book with {first}
                        </a>
                        <Link to="/portfolio" className="textLink">
                            Meet the team <BsArrowRight />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Founder;
