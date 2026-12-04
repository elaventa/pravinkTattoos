import React, { useEffect, useState } from "react";
import { StaticImage } from "gatsby-plugin-image";
import { BsInstagram, BsTelephone, BsWhatsapp, BsX } from "react-icons/bs";
import { IoNavigateOutline } from "react-icons/io5";
import { useSiteContent } from "../../data/useSiteContent";
import OpenStatus from "../OpenStatus";
import { INSTAGRAM, PHONE, WHATSAPP } from "../../data/locations";

/**
 * Desktop: floating Instagram / WhatsApp buttons.
 * Phones: a booking bar along the bottom – Call · WhatsApp · Instagram · Directions
 * (Directions opens a sheet to pick one of the three studios).
 */
const FloatingSocial = () => {
    const { locations, hours } = useSiteContent();
    const [sheet, setSheet] = useState(false);

    useEffect(() => {
        if (!sheet) return;
        const onKey = (e) => e.key === "Escape" && setSheet(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [sheet]);

    return (
        <>
            {/* Desktop */}
            <div className="floating-social">
                <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="instagram"
                    aria-label="Instagram"
                >
                    <StaticImage
                        placeholder="blurred"
                        layout="constrained"
                        src="../../images/instagram-icon.png"
                        alt="Instagram"
                        width={50}
                    />
                </a>
                <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp"
                    aria-label="WhatsApp"
                >
                    <StaticImage
                        placeholder="blurred"
                        layout="constrained"
                        src="../../images/whatsapp-icon.png"
                        alt="WhatsApp"
                        width={50}
                    />
                </a>
            </div>

            {/* Phones */}
            <nav className="bookingBar" aria-label="Quick contact">
                <a href={`tel:${PHONE}`} className="barBtn">
                    <BsTelephone />
                    <span>Call</span>
                </a>
                <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="barBtn main"
                >
                    <BsWhatsapp />
                    <span>WhatsApp</span>
                </a>
                <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="barBtn"
                >
                    <BsInstagram />
                    <span>Instagram</span>
                </a>
                <button
                    type="button"
                    className="barBtn"
                    onClick={() => setSheet(true)}
                    aria-haspopup="dialog"
                >
                    <IoNavigateOutline />
                    <span>Directions</span>
                </button>
            </nav>

            {sheet && (
                <div
                    className="studioSheetBackdrop"
                    role="presentation"
                    onClick={() => setSheet(false)}
                >
                    <div
                        className="studioSheet"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Choose a studio"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="sheetHead">
                            <p className="eyebrow">Directions to</p>
                            <button
                                type="button"
                                className="close"
                                onClick={() => setSheet(false)}
                                aria-label="Close"
                            >
                                <BsX />
                            </button>
                        </div>
                        <ul>
                            {locations.map((loc) => (
                                <li key={loc.slug}>
                                    <a
                                        href={loc.mapUrl || WHATSAPP}
                                        target="_blank"
                                        rel="noreferrer"
                                        data-studio={loc.slug}
                                    >
                                        <span className="name">{loc.shortName}</span>
                                        <span className="tag">{loc.badge}</span>
                                        <OpenStatus hours={hours[loc.slug]} />
                                        <IoNavigateOutline className="go" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </>
    );
};

export default FloatingSocial;
