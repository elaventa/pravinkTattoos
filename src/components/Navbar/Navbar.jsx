import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import React, { useState } from "react";
import { BsTelephone } from "react-icons/bs";
import LogoDark from "../LogoDark";
import LogoLight from "../LogoLight";
import { requestIntro } from "../../utils/intro";

const links = [
    { to: "/portfolio", label: "Portfolio" },
    { to: "/category", label: "Gallery" },
    { to: "/#studios", label: "Our Studios" },
    { to: "#contact", label: "Contact" },
];

const Navbar = () => {
    const [clicked, setclicked] = useState(false);
    const close = () => setclicked(false);

    return (
        <nav className={`navbar ${clicked}`}>
            <Link
                to="/"
                onClick={() => {
                    close();
                    // replay the intro animation when the logo is clicked
                    requestIntro(window.location.pathname === "/");
                }}
                aria-label="Prav Ink Tattoos – home"
            >
                {clicked ? <LogoLight /> : <LogoDark />}
            </Link>

            <ul className={`navItems ${clicked}`}>
                {links.map((l, i) => (
                    <li key={l.to}>
                        <Link onClick={close} to={l.to} className="navItem">
                            <span className="num">0{i + 1}</span>
                            {l.label}
                        </Link>
                    </li>
                ))}
                <li className="navCtas">
                    <a
                        href="https://wa.me/919921209571"
                        className="whatsappLink"
                        aria-label="WhatsApp"
                    >
                        <StaticImage
                            placeholder="blurred"
                            layout="constrained"
                            src="../../images/whatsapp-icon.png"
                            alt="WhatsApp"
                            width={32}
                            className="whatsappIcon"
                        />
                    </a>
                    <a href="tel:+919921209571" className="btn callBtn">
                        <BsTelephone />
                        Call Now
                    </a>
                </li>
            </ul>

            <div className="mobileNav">
                <a
                    href="https://wa.me/919921209571"
                    className="whatsappLink"
                    aria-label="WhatsApp"
                >
                    <StaticImage
                        placeholder="blurred"
                        layout="constrained"
                        src="../../images/whatsapp-icon.png"
                        alt="WhatsApp"
                        width={28}
                        className="whatsappIcon"
                    />
                </a>
                <a href="tel:+919921209571" className="call" aria-label="Call">
                    <BsTelephone className="icon" />
                </a>
                <button
                    type="button"
                    onClick={() => setclicked(!clicked)}
                    className={`hamburger ${clicked}`}
                    aria-label={clicked ? "Close menu" : "Open menu"}
                    aria-expanded={clicked}
                >
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
