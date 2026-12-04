import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { Navigation } from "swiper";
import { graphql, useStaticQuery } from "gatsby";
import { useSiteContent } from "../data/useSiteContent";

const GoogleG = () => (
    <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.5z" />
    </svg>
);

// Rating badge – only shows what has been filled in (data/locations.js)
const GoogleBadge = () => {
    const { rating, count, url } = useSiteContent().google;
    if (!rating && !url) return null;
    const inner = (
        <>
            <GoogleG />
            {rating && (
                <span className="score">
                    {rating}
                    <span className="stars" aria-label={`${rating} out of 5 stars`}>
                        ★★★★★
                    </span>
                </span>
            )}
            <span className="count">
                {count ? `${count} reviews on Google` : "Reviews on Google"}
            </span>
        </>
    );
    return url ? (
        <a className="googleBadge" href={url} target="_blank" rel="noreferrer">
            {inner}
            <span className="read">Read all →</span>
        </a>
    ) : (
        <div className="googleBadge">{inner}</div>
    );
};

// Studio name for a review's "studio" value
const STUDIO_NAMES = {
    palolem: "Palolem Beach",
    "palolem-agonda": "Palolem–Agonda Road",
    "agonda-beach": "Agonda Beach",
};

const Reviews = () => {
    const { reviews: studioReviews, locations } = useSiteContent();
    const data = useStaticQuery(graphql`
        query {
            allSanityReview(sort: { fields: _createdAt, order: DESC }) {
                nodes {
                    id
                    reviewer
                    comment
                }
            }
        }
    `);

    // Reviews with stars etc. from the Studio; the basic list as a fallback
    const reviews = studioReviews.length
        ? studioReviews
        : data.allSanityReview.nodes.map((r) => ({ ...r, _id: r.id }));
    const studioName = (slug) =>
        (locations.find((l) => l.slug === slug) || {}).shortName || STUDIO_NAMES[slug];
    if (!reviews.length) return null;

    return (
        <section className="reviews" id="reviews">
            <div className="inner">
                <header className="sectionHead withActions">
                    <div>
                        <p className="eyebrow">Client stories</p>
                        <h2 className="display">
                            Hear What Our Clients <em>Have to Say</em>
                        </h2>
                        <span className="rule" />
                    </div>
                    <div className="actions">
                        <button type="button" className="arrowBtn reviews-prev" aria-label="Previous review">
                            <BsArrowLeft />
                        </button>
                        <button type="button" className="arrowBtn reviews-next" aria-label="Next review">
                            <BsArrowRight />
                        </button>
                    </div>
                </header>
                <GoogleBadge />

                <Swiper
                    spaceBetween={24}
                    modules={[Navigation]}
                    navigation={{
                        nextEl: ".reviews-next",
                        prevEl: ".reviews-prev",
                    }}
                    breakpoints={{
                        200: { slidesPerView: 1 },
                        800: { slidesPerView: 2 },
                        1200: { slidesPerView: 3 },
                    }}
                >
                    {reviews.map((review) => (
                        <SwiperSlide key={review._id}>
                            <figure className="reviewWrapper">
                                <span className="quote" aria-hidden="true">
                                    “
                                </span>
                                {review.rating > 0 && (
                                    <span
                                        className="reviewStars"
                                        role="img"
                                        aria-label={`${review.rating} out of 5 stars`}
                                    >
                                        {"★".repeat(review.rating)}
                                        <span className="off">{"★".repeat(5 - review.rating)}</span>
                                    </span>
                                )}
                                <blockquote className="content">
                                    {review.comment}
                                </blockquote>
                                <figcaption className="person">
                                    <span className="dash" /> {review.reviewer}
                                    {(review.country || review.studio || review.source) && (
                                        <span className="reviewMeta">
                                            {[
                                                review.country,
                                                review.studio && studioName(review.studio),
                                                review.source && `via ${review.source}`,
                                            ]
                                                .filter(Boolean)
                                                .join(" · ")}
                                        </span>
                                    )}
                                </figcaption>
                            </figure>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Reviews;
