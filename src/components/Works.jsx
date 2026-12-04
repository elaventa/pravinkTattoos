import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { BsArrowLeft, BsArrowRight, BsInstagram } from "react-icons/bs";
import { Navigation, Autoplay } from "swiper";
import { graphql, useStaticQuery, Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { INSTAGRAM, INSTAGRAM_HANDLE } from "../data/locations";
import { useSiteContent } from "../data/useSiteContent";

const Works = () => {
    // Swiper's loop + breakpoints differ between server and browser,
    // so the carousel is rendered in the browser only (avoids hydration errors).
    const [isClient, setIsClient] = useState(false);
    const { galleryMeta } = useSiteContent();
    useEffect(() => setIsClient(true), []);

    // Fetch data from Sanity
    const data = useStaticQuery(graphql`
        query {
            allSanityGalleryImage(sort: { fields: _createdAt, order: DESC }) {
                nodes {
                    id
                    _id
                    image {
                        asset {
                            gatsbyImageData(width: 600, placeholder: BLURRED)
                        }
                    }
                }
            }
        }
    `);

    return (
        <section className="recentWorks">
            <div className="inner">
                <header className="sectionHead withActions">
                    <div>
                        <p className="eyebrow">Real art · Real stories</p>
                        <h2 className="display">
                            Our Recent <em>Works</em>
                        </h2>
                        <span className="rule" />
                    </div>
                    <div className="actions">
                        <button
                            type="button"
                            id="swiper-back"
                            className="arrowBtn"
                            aria-label="Previous"
                        >
                            <BsArrowLeft />
                        </button>
                        <button
                            type="button"
                            id="swiper-forward"
                            className="arrowBtn"
                            aria-label="Next"
                        >
                            <BsArrowRight />
                        </button>
                    </div>
                </header>
            </div>

            {isClient && (
            <Swiper
                className="worksSwiper"
                modules={[Navigation, Autoplay]}
                loop={true}
                autoplay={{ delay: 3500, disableOnInteraction: true }}
                spaceBetween={24}
                slidesPerView={1.25}
                navigation={{
                    nextEl: "#swiper-forward",
                    prevEl: "#swiper-back",
                }}
                breakpoints={{
                    600: { slidesPerView: 2.2 },
                    1000: { slidesPerView: 3.2 },
                    1400: { slidesPerView: 4.2 },
                }}
            >
                {data.allSanityGalleryImage.nodes.map((img, i) => (
                    <SwiperSlide key={img.id}>
                        <div className="frame">
                            <GatsbyImage
                                image={getImage(img.image.asset)}
                                alt={
                                    galleryMeta[img._id]?.alt
                                        ? `${galleryMeta[img._id].alt} – Prav Ink Tattoos, Goa`
                                        : `Tattoo by Prav Ink Tattoos, Goa – recent work ${i + 1}`
                                }
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            )}

            <div className="inner footerRow">
                <Link to="/category" className="textLink">
                    View the full gallery <BsArrowRight />
                </Link>
                <a
                    target="_blank"
                    rel="noreferrer"
                    href={INSTAGRAM}
                    className="textLink"
                >
                    <BsInstagram /> Follow {INSTAGRAM_HANDLE}
                </a>
            </div>
        </section>
    );
};

export default Works;
