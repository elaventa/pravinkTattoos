import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import React, { useState } from "react";
import { BsArrowRight, BsTelephone } from "react-icons/bs";
import LogoDark from "../LogoDark";
import LogoLight from "../LogoLight";
import { requestIntro } from "../../utils/intro";
import { PHONE, WHATSAPP } from "../../data/locations";
import { useSiteContent } from "../../data/useSiteContent";

const Navbar = () => {
    const [clicked, setclicked] = useState(false);
    const close = () => setclicked(false);
    const { styles, locations } = useSiteContent();

    // Styles and Studios open a dropdown on computers; on phones the pages
    // are listed under them in the full-screen menu.
    const links = [
        { to: "/category/", label: "Gallery" },
        {
            to: "/#portfolio",
            label: "Styles",
            menu: styles.map((st) => ({ to: `/tattoos/${st.slug}/`, label: st.title })),
            all: { to: "/#portfolio", label: "All styles" },
        },
        { to: "/portfolio/", label: "Artists" },
        {
            to: "/#studios",
            label: "Studios",
            menu: locations.map((l) => ({ to: `/${l.slug}/`, label: l.shortName, note: l.badge })),
            all: { to: "/#studios", label: "Compare studios" },
        },
    ];

    return (
        <nav className={`navbar ${clicked}`}>
            <Link
                to="/"
                onClick={() => {
                    close();
                    // replay the intro animation when the logo is clicked
                    requestIntro(window.location.pathname === "/");
                }}
            >
                {clicked ? <LogoLight /> : <LogoDark />}
            </Link>

            <ul className={`navItems ${clicked}`}>
                {links.map((l, i) => (
                    <li key={l.label} className={l.menu ? "hasMenu" : undefined}>
                        <Link
                            onClick={close}
                            to={l.to}
                            className="navItem"
                            aria-haspopup={l.menu ? "true" : undefined}
                        >
                            <span className="num">0{i + 1}</span>
                            {l.label}
                            {l.menu && <span className="caret" aria-hidden="true" />}
                        </Link>
                        {l.menu && (
                            <div className="subMenu">
                                <ul>
                                    {l.menu.map((m) => (
                                        <li key={m.to}>
                                            <Link to={m.to} onClick={close}>
                                                {m.label}
                                                {m.note && <small>{m.note}</small>}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                                <Link to={l.all.to} onClick={close} className="subAll">
                                    {l.all.label} <BsArrowRight />
                                </Link>
                            </div>
                        )}
                    </li>
                ))}
                <li className="navCtas">
                    <a
                        href={WHATSAPP}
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
                    <a href={`tel:${PHONE}`} className="phoneIcon" aria-label="Call us">
                        <BsTelephone />
                    </a>
                    <Link to="/#contact" onClick={close} className="btn callBtn">
                        Book a Tattoo
                    </Link>
                </li>
            </ul>

            <div className="mobileNav">
                <a
                    href={WHATSAPP}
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
                <a href={`tel:${PHONE}`} className="call" aria-label="Call">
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
