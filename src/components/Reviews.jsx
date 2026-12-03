import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { Navigation } from "swiper";
import { graphql, useStaticQuery } from "gatsby";

const Reviews = () => {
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

    return (
        <section className="reviews">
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
                    {data.allSanityReview.nodes.map((review) => (
                        <SwiperSlide key={review.id}>
                            <figure className="reviewWrapper">
                                <span className="quote" aria-hidden="true">
                                    “
                                </span>
                                <blockquote className="content">
                                    {review.comment}
                                </blockquote>
                                <figcaption className="person">
                                    <span className="dash" /> {review.reviewer}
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
