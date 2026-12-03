import React from "react";
import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import { BsArrowRight } from "react-icons/bs";
import locations from "../data/locations";

// Home-page section listing all three studios. Rendered on the server,
// so search engines and AI crawlers can read it (unlike the JS-only slider).
const Studios = () => (
    <section id="studios" className="studios poster">
        <StaticImage
            src="../images/decor/mountains.png"
            alt=""
            aria-hidden="true"
            placeholder="none"
            className="decor decorMountains"
        />
        <div className="inner">
            <p className="eyebrow">Prav Ink Tattoos · South Goa</p>
            <h2 className="display">
                Three Studios,
                <br />
                <em>One Craft</em>
            </h2>
            <span className="rule" />
            <p className="lede">
                Our main studio on Palolem Beach, our premium studio on the
                Palolem–Agonda road, and our newest studio on Agonda Beach.
                Same artists, same standards.
            </p>

            <div className="cards">
                {locations.map((loc, i) => (
                    <Link
                        to={`/${loc.slug}/`}
                        key={loc.slug}
                        className="studioCard"
                    >
                        <span className="num">0{i + 1}</span>
                        <span className="eyebrow">{loc.badge}</span>
                        <h3>{loc.shortName}</h3>
                        <span className="rule" />
                        <p>{loc.tagline}</p>
                        <span className="go">
                            Visit studio <BsArrowRight />
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);

export default Studios;
