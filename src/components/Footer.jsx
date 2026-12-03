import React from "react";
import { Link } from "gatsby";
import { BsArrowRight, BsInstagram, BsWhatsapp } from "react-icons/bs";
import { IoCallOutline, IoMailOutline } from "react-icons/io5";
import LogoLight from "./LogoLight";
import locations from "../data/locations";

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="inner">
                <div className="col brand">
                    <LogoLight />
                    <p className="tagline">
                        Custom fine-line, dot-work and black & grey tattoos in
                        South Goa.
                    </p>
                    <div className="icons">
                        <a
                            target="_blank"
                            rel="noreferrer"
                            href="https://instagram.com/pravinktattoos"
                            aria-label="Instagram"
                        >
                            <BsInstagram />
                        </a>
                        <a
                            target="_blank"
                            rel="noreferrer"
                            href="https://wa.me/+919921209571"
                            aria-label="WhatsApp"
                        >
                            <BsWhatsapp />
                        </a>
                    </div>
                </div>

                <div className="col">
                    <h2 className="title">Our Studios</h2>
                    <ul className="studioLinks">
                        {locations.map((loc) => (
                            <li key={loc.slug}>
                                <Link to={`/${loc.slug}/`}>
                                    {loc.shortName}
                                    <small>{loc.badge}</small>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link to="/#studios" className="textLink light">
                        Find your nearest studio <BsArrowRight />
                    </Link>
                </div>

                <div className="col">
                    <h2 className="title">Contact Us</h2>
                    <a href="tel:+919921209571" className="content">
                        <IoCallOutline className="icon" />
                        +91 99212 09571
                    </a>
                    <a href="mailto:pravinkhavadiya@gmail.com" className="content">
                        <IoMailOutline className="icon" />
                        pravinkhavadiya@gmail.com
                    </a>
                </div>

                <div className="col">
                    <h2 className="title">Explore</h2>
                    <Link to="/portfolio" className="content">Portfolio</Link>
                    <Link to="/category" className="content">Tattoo Gallery</Link>
                    <a
                        href="https://palolempiercingshop.com"
                        target="_blank"
                        rel="noreferrer"
                        className="content"
                    >
                        Piercing
                    </a>
                </div>
            </div>

            <div className="credits">
                <p>© {new Date().getFullYear()} Prav Ink Tattoos · All Rights Reserved</p>
                <p>Palolem · Agonda · South Goa</p>
            </div>
        </footer>
    );
};

export default Footer;
