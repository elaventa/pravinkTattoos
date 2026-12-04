import React, { useEffect, useRef } from "react";
import { graphql, useStaticQuery } from "gatsby";
import { useSiteContent } from "../data/useSiteContent";
import { sanityImageUrl } from "../utils/sanityImage";
import { BsArrowRight, BsInstagram } from "react-icons/bs";
import { INSTAGRAM } from "../data/locations";

// Plays only while on screen, to save mobile data
const Clip = ({ src, poster, label }) => {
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
        <video
            ref={ref}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="none"
            aria-label={label}
        />
    );
};

/**
 * "In the studio" – short videos uploaded in Sanity Studio (Studio videos)
 * plus any in src/videos. Hidden when there are none.
 */
/* global __PRAV_SAMPLES__ */
const SHOW_SAMPLES = typeof __PRAV_SAMPLES__ !== "undefined" && __PRAV_SAMPLES__;

const Reels = () => {
    const { reels } = useSiteContent();
    const data = useStaticQuery(graphql`
        query StudioVideos {
            allFile(
                filter: { sourceInstanceName: { eq: "videos" }, relativeDirectory: { eq: "" } }
                sort: { name: ASC }
            ) {
                nodes {
                    name
                    extension
                    publicURL
                }
            }
            samples: allFile(
                filter: { sourceInstanceName: { eq: "videos" }, relativeDirectory: { eq: "samples" } }
                sort: { name: ASC }
            ) {
                nodes {
                    name
                    extension
                    publicURL
                }
            }
        }
    `);
    // Clips + their cover images (same file name) from a folder
    const clipsFrom = (files) => {
        const posters = Object.fromEntries(
            files.filter((f) => /jpe?g|png|webp/.test(f.extension)).map((f) => [f.name, f.publicURL])
        );
        return files
            .filter((f) => /mp4|webm|mov/.test(f.extension))
            .map((f) => ({
                key: f.name,
                src: f.publicURL,
                poster: posters[f.name],
                title: f.name.replace(/^\d+-/, "").replace(/-/g, " "),
            }));
    };
    const local = clipsFrom(data.allFile.nodes);
    const fromStudio = reels.map((r) => ({
        key: r._id,
        src: r.url,
        poster: sanityImageUrl(r.poster, 600),
        title: r.title || "studio video",
    }));
    let videos = [...fromStudio, ...local];
    // Nothing real yet: sample clips on the laptop / demo (never live)
    if (!videos.length && SHOW_SAMPLES) {
        videos = clipsFrom(data.samples.nodes).map((v) => ({ ...v, sample: true }));
    }
    if (!videos.length) return null;

    return (
        <section className="reels">
            <div className="inner">
                <header className="sectionHead withActions">
                    <div>
                        <p className="eyebrow">Behind the needle</p>
                        <h2 className="display">
                            In the <em>studio</em>
                        </h2>
                        <span className="rule" />
                    </div>
                    <a
                        href={INSTAGRAM}
                        target="_blank"
                        rel="noreferrer"
                        className="textLink"
                    >
                        <BsInstagram /> More on Instagram <BsArrowRight />
                    </a>
                </header>
            </div>
            <ul className="reelTrack">
                {videos.map((v) => (
                    <li key={v.key} className="frame">
                        <Clip src={v.src} poster={v.poster} label={`Prav Ink Tattoos studio video – ${v.title}`} />
                        {v.sample && <span className="sampleTag">Sample</span>}
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Reels;
