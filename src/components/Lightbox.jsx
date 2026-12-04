import React, { useCallback, useEffect, useRef } from "react";
import { GatsbyImage } from "gatsby-plugin-image";
import { BsArrowLeft, BsArrowRight, BsWhatsapp, BsX } from "react-icons/bs";

/**
 * Full-screen photo viewer: arrows / keyboard / swipe, Esc to close,
 * and a "Book this style" WhatsApp button.
 * items: [{ image (gatsbyImageData), alt, caption?, meta? }]
 * bookHref: a link, or a function (item) => link
 */
const Lightbox = ({ items, index, onIndex, onClose, label, bookHref }) => {
    const touch = useRef(null);
    const closeRef = useRef(null);
    const count = items.length;
    const go = useCallback(
        (d) => onIndex((index + d + count) % count),
        [index, count, onIndex]
    );

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current && closeRef.current.focus();
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [go, onClose]);

    const item = items[index];
    if (!item) return null;

    return (
        <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${label || "Tattoo"} – photo ${index + 1} of ${count}`}
            onClick={onClose}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
                if (touch.current === null) return;
                const dx = e.changedTouches[0].clientX - touch.current;
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
                touch.current = null;
            }}
        >
            <div className="lbTop" onClick={(e) => e.stopPropagation()}>
                <span className="counter">
                    <span className="num">{String(index + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
                    {label && <span className="lbLabel"> · {label}</span>}
                </span>
                <button ref={closeRef} type="button" className="lbClose" onClick={onClose} aria-label="Close">
                    <BsX />
                </button>
            </div>

            <div className="lbStage" onClick={(e) => e.stopPropagation()}>
                <GatsbyImage
                    key={index}
                    image={item.image}
                    alt={item.alt}
                    objectFit="contain"
                    className="lbImg"
                    loading="eager"
                />
            </div>

            {count > 1 && (
                <>
                    <button
                        type="button"
                        className="lbNav prev"
                        aria-label="Previous photo"
                        onClick={(e) => {
                            e.stopPropagation();
                            go(-1);
                        }}
                    >
                        <BsArrowLeft />
                    </button>
                    <button
                        type="button"
                        className="lbNav next"
                        aria-label="Next photo"
                        onClick={(e) => {
                            e.stopPropagation();
                            go(1);
                        }}
                    >
                        <BsArrowRight />
                    </button>
                </>
            )}

            {(item.caption || bookHref) && (
                <div className="lbBottom" onClick={(e) => e.stopPropagation()}>
                    {item.caption && (
                        <p className="lbCaption">
                            {item.caption}
                            {item.meta && <span>{item.meta}</span>}
                        </p>
                    )}
                    {bookHref && (
                    <a
                        href={typeof bookHref === "function" ? bookHref(item) : bookHref}
                        target="_blank"
                        rel="noreferrer"
                        className="btn light"
                    >
                        <BsWhatsapp /> Book this style
                    </a>
                    )}
                </div>
            )}
        </div>
    );
};

export default Lightbox;
