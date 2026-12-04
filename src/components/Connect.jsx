import React from "react";
import { BsArrowRight, BsTelephone, BsEnvelope, BsInstagram, BsWhatsapp } from "react-icons/bs";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import locations from "../data/locations";

const Connect = () => {
    return (
        <section id="connect" className="connect">
            <div className="inner">
                <div className="image frame">
                    <StaticImage
                        placeholder="blurred"
                        layout="constrained"
                        src="../images/studio/studio-room.jpg"
                        alt="Inside a Prav Ink Tattoos studio – tattoo chair, flash art and plants"
                        className="photo"
                    />
                </div>

                <div className="content">
                    <p className="eyebrow">Book your session</p>
                    <h2 className="display">
                        Connect <em>with us</em>
                    </h2>
                    <span className="rule" />

                    <div className="rows">
                        <a href="tel:+919921209571" className="row">
                            <span className="label">
                                <BsTelephone /> Call us
                            </span>
                            <span className="value">+91 99212 09571</span>
                        </a>
                        <a href="mailto:pravinkhavadiya@gmail.com" className="row">
                            <span className="label">
                                <BsEnvelope /> Mail us
                            </span>
                            <span className="value">pravinkhavadiya@gmail.com</span>
                        </a>
                        <div className="row studiosRow">
                            <span className="label">Locate us – 3 studios</span>
                            <span className="value">
                                {locations.map((loc) => (
                                    <Link key={loc.slug} to={`/${loc.slug}/`}>
                                        {loc.shortName}
                                        <small>{loc.badge}</small>
                                    </Link>
                                ))}
                            </span>
                        </div>
                    </div>

                    <div className="actions">
                        <a
                            href="https://wa.me/919921209571"
                            target="_blank"
                            rel="noreferrer"
                            className="btn light"
                        >
                            <BsWhatsapp /> WhatsApp us
                        </a>
                        <a
                            target="_blank"
                            rel="noreferrer"
                            href="https://instagram.com/pravinktattoos"
                            className="textLink light"
                        >
                            <BsInstagram /> Instagram <BsArrowRight />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Connect;
