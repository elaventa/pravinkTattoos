import React, { useState } from "react";
import { Link, graphql, useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, A11y, Keyboard } from "swiper";
import { useSiteContent } from "../data/useSiteContent";
import { resolvePhoto } from "../utils/sanityImage";
import { BRAND } from "../data/locations";

// "Tattoo Portfolio" – a centred poster slider, one poster per style
// (editable in Sanity: Tattoo styles). The posters carry their own text, so
// they are always shown whole: each slide takes the image's own shape and is
// never cropped. The poster in the centre is full size; its neighbours sit
// smaller and dimmed on either side.

const pad = (n) => String(n).padStart(2, "0");

// first sentence of a style's intro, for the caption under the poster
const firstSentence = (intro) => {
    const text = Array.isArray(intro) ? intro[0] : intro;
    if (!text || typeof text !== "string") return "";
    const m = text.match(/^.*?[.!?](\s|$)/);
    return (m ? m[0] : text).trim();
};

const StylesPortfolio = () => {
    const { styles } = useSiteContent();
    const [active, setActive] = useState(0);
    const [swiper, setSwiper] = useState(null);
    const data = useStaticQuery(graphql`
        query StyleTiles {
            allFile(
                filter: { sourceInstanceName: { eq: "images" }, relativeDirectory: { eq: "branch-work" } }
            ) {
                nodes {
                    base
                    childImageSharp {
                        gatsbyImageData(width: 900, placeholder: BLURRED)
                    }
                }
            }
        }
    `);
    const byName = Object.fromEntries(data.allFile.nodes.map((n) => [n.base, n]));
    const current = styles[active] || styles[0];
    if (!styles.length) return null;

    return (
        <section id="portfolio" className="stylesPortfolio">
            <div className="inner">
                <header className="sectionHead withActions">
                    <div>
                        <p className="eyebrow">Explore our work</p>
                        <h2 className="display">
                            Tattoo <em>Portfolio</em>
                        </h2>
                        <span className="rule" />
                    </div>
                    <Link to="/category" className="textLink">
                        View full gallery <BsArrowRight />
                    </Link>
                </header>
            </div>

            <Swiper
                className="posterSwiper"
                modules={[Navigation, Autoplay, A11y, Keyboard]}
                slidesPerView="auto"
                centeredSlides={true}
                slideToClickedSlide={true}
                grabCursor={true}
                rewind={true}
                keyboard={{ enabled: true, onlyInViewport: true }}
                speed={700}
                autoplay={{ delay: 4500, disableOnInteraction: true, pauseOnMouseEnter: true }}
                spaceBetween={14}
                breakpoints={{ 600: { spaceBetween: 28 }, 1000: { spaceBetween: 40 } }}
                navigation={{ prevEl: ".posterPrev", nextEl: ".posterNext" }}
                onSwiper={setSwiper}
                onSlideChange={(sw) => setActive(sw.activeIndex)}
            >
                {styles.map((s, i) => {
                    const photo = resolvePhoto(s.tile || s.images[0], byName, { width: 900 });
                    const ratio = photo && photo.image ? photo.image.width / photo.image.height : 0.8;
                    return (
                        <SwiperSlide key={s.slug}>
                            <div className="poster">
                                <div className="posterImg" style={{ aspectRatio: String(ratio) }}>
                                    {photo && (
                                        <GatsbyImage
                                            image={photo.image}
                                            alt={`${s.title} by ${BRAND}`}
                                            objectFit="contain"
                                        />
                                    )}
                                </div>
                                <Link
                                    to={`/tattoos/${s.slug}/`}
                                    className="posterLink"
                                    aria-label={`${s.title} – see the style`}
                                    tabIndex={i === active ? 0 : -1}
                                />
                            </div>
                        </SwiperSlide>
                    );
                })}
            </Swiper>

            <div className="inner posterCaption" aria-live="polite">
                <button type="button" className="arrowBtn posterPrev" aria-label="Previous style">
                    <BsArrowLeft />
                </button>
                <div className="captionText" key={current.slug}>
                    <p className="counter">
                        <span>{pad(active + 1)}</span> / {pad(styles.length)}
                    </p>
                    <h3>{current.title}</h3>
                    {firstSentence(current.intro) && <p className="blurb">{firstSentence(current.intro)}</p>}
                    <Link to={`/tattoos/${current.slug}/`} className="textLink">
                        Explore this style <BsArrowRight />
                    </Link>
                </div>
                <button type="button" className="arrowBtn posterNext" aria-label="Next style">
                    <BsArrowRight />
                </button>
            </div>

            <div className="inner posterDots">
                {styles.map((s, i) => (
                    <button
                        type="button"
                        key={s.slug}
                        className={i === active ? "dot on" : "dot"}
                        aria-label={`Show ${s.title}`}
                        aria-current={i === active}
                        onClick={() => swiper && swiper.slideTo(i)}
                    />
                ))}
            </div>
        </section>
    );
};

export default StylesPortfolio;
