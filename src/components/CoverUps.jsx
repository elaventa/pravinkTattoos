import React, { useEffect, useRef, useState } from "react";
import { GatsbyImage } from "gatsby-plugin-image";
import { BsWhatsapp } from "react-icons/bs";
import { bookingUrl } from "../data/locations";
import { useSiteContent } from "../data/useSiteContent";
import { sanityImage, sanityImageUrl, hotspotPosition } from "../utils/sanityImage";

// Drag (or use the arrow keys on) the handle to compare before / after
const Compare = ({ before, after, name, beforePos, afterPos }) => {
    const [pos, setPos] = useState(50);
    return (
        <div className="compare frame">
            <div className="compareStage">
                <GatsbyImage image={before} alt={`${name} – before the cover-up`} className="cImg" objectPosition={beforePos} />
                <div className="after" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
                    <GatsbyImage image={after} alt={`${name} – after the cover-up`} className="cImg" objectPosition={afterPos} />
                </div>
                <span className="handle" style={{ left: `${pos}%` }} aria-hidden="true">
                    <span />
                </span>
                <span className="tagB">Before</span>
                <span className="tagA">After</span>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={pos}
                    onChange={(e) => setPos(Number(e.target.value))}
                    aria-label={`Compare before and after: ${name}`}
                />
            </div>
        </div>
    );
};

/**
 * Cover-up before/after sliders: from Sanity Studio (Cover-ups) plus any
 * pairs in src/images/cover-ups. Hidden when there are none.
 */
// A finished cover-up as a short muted video, for pieces where there's no
// "before" photo. Plays only while on screen.
const CoverVideo = ({ src, poster, name }) => {
    const ref = useRef(null);
    useEffect(() => {
        const v = ref.current;
        if (!v || typeof IntersectionObserver === "undefined") return;
        const io = new IntersectionObserver(
            ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
            { threshold: 0.4 }
        );
        io.observe(v);
        return () => io.disconnect();
    }, []);
    return (
        <figure className="compare coverVideo frame">
            <div className="compareStage">
                <video
                    ref={ref}
                    src={src}
                    poster={poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={`${name} – finished cover-up tattoo`}
                />
                <span className="tagA">Cover-up</span>
            </div>
            <figcaption>{name}</figcaption>
        </figure>
    );
};

/**
 * Cover-ups, from Sanity Studio (Cover-ups) only. Each one is a before/after
 * photo pair (slider) or a video of the finished piece. The whole section is
 * hidden until the client adds one.
 */
const CoverUps = () => {
    const { coverUps } = useSiteContent();
    if (!coverUps.length) return null;

    const items = coverUps.map((c) => {
        const name = c.title || "Cover-up tattoo";
        const isPair = c.before && c.before.asset && c.after && c.after.asset;
        return isPair
            ? {
                  key: c._id,
                  name,
                  before: sanityImage(c.before, { width: 900, aspectRatio: 4 / 5 }),
                  after: sanityImage(c.after, { width: 900, aspectRatio: 4 / 5 }),
                  beforePos: hotspotPosition(c.before),
                  afterPos: hotspotPosition(c.after),
              }
            : { key: c._id, name, video: c.video, poster: sanityImageUrl(c.after, 720) };
    });
    const hasPairs = items.some((x) => !x.video);

    return (
        <section className="coverUps">
            <div className="inner">
                <header className="sectionHead withActions">
                    <div>
                        <p className="eyebrow">Second chances</p>
                        <h2 className="display">
                            {hasPairs ? (
                                <>
                                    Cover-ups, <em>before &amp; after</em>
                                </>
                            ) : (
                                <>
                                    Cover-up <em>tattoos</em>
                                </>
                            )}
                        </h2>
                        <span className="rule" />
                    </div>
                    <a
                        href={bookingUrl("Hi Prav Ink Tattoos! I'd like to ask about covering up an old tattoo.")}
                        target="_blank"
                        rel="noreferrer"
                        className="btn"
                    >
                        <BsWhatsapp /> Ask about a cover-up
                    </a>
                </header>
                <div className="compareGrid">
                    {items.map(({ key, video, ...p }) =>
                        video ? <CoverVideo key={key} src={video} {...p} /> : <Compare key={key} {...p} />
                    )}
                </div>
            </div>
        </section>
    );
};

export default CoverUps;
