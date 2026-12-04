import React, { useEffect, useState } from "react";
import { graphql, useStaticQuery, Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper";
import { BsArrowRight } from "react-icons/bs";
import { motion } from "framer-motion";
import { useSiteContent } from "../data/useSiteContent";
import { sanityImageUrl, hotspotPosition } from "../utils/sanityImage";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// The "three studios" banner – first slide of the hero slider. Also rendered
// on its own before the slider loads, so it appears instantly.
const BranchSlide = ({ locations, banner }) => (
          <div className="branchSlide poster">
            <div className="paper">
              <span className="decor decorMountains decorBg" aria-hidden="true" />
              <span className="decor decorLeaves decorBg" aria-hidden="true" />
              <div className="text">
                <p className="eyebrow">{banner.eyebrow}</p>
                <h1 className="display">
                  {banner.title}
                  {banner.titleItalic && (
                    <>
                      <br />
                      <em>{banner.titleItalic}</em>
                    </>
                  )}
                </h1>
                <span className="rule" />
                <p className="lede">
                  {banner.text}
                </p>
                <ul className="branchList">
                  {locations.map((loc, i) => (
                    <li key={loc.slug}>
                      <Link to={`/${loc.slug}/`}>
                        <span className="num">0{i + 1}</span>
                        <span className="name">{loc.shortName}</span>
                        <span className="tag">{loc.badge}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="actions">
                  <Link to="/agonda-beach/" className="btn">
                    Visit Agonda Studio <BsArrowRight />
                  </Link>
                  <Link to="/#studios" className="textLink">
                    All studios <BsArrowRight />
                  </Link>
                </div>
              </div>
            </div>
            <div className="photo">
              <div
                className="photoImg photoBg"
                role="img"
                aria-label={
                  banner.image
                    ? banner.image.alt || "Prav Ink Tattoos studio"
                    : "Prav Ink Tattoos artist placing a stencil on a client's arm"
                }
                // photo uploaded in Site settings replaces the default one
                style={
                  banner.image
                    ? {
                        backgroundImage: `url(${sanityImageUrl(banner.image, 1100)})`,
                        backgroundPosition: hotspotPosition(banner.image),
                      }
                    : undefined
                }
              />
            </div>
          </div>
);

// A photo slide from Sanity Studio (Home slider)
const PhotoSlide = ({ slide }) => {
  const bgImage = getImage(slide.image.asset);
  return (
    <div className="photoSlide">
      <GatsbyImage image={bgImage} alt={slide.title} className="bg" loading="eager" />
      <div className="shade" />
      <div className="content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Prav Ink Tattoos · South Goa
        </motion.p>
        <motion.h2
          className="display"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
        >
          {slide.title}
        </motion.h2>
        <span className="rule" />
        {slide.description && (
          <motion.p
            className="lede"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          >
            {slide.description}
          </motion.p>
        )}
        <motion.div
          className="actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8, ease: "easeOut" }}
        >
          <Link to="/#contact" className="btn light">
            Contact Us <BsArrowRight />
          </Link>
          <Link to="/#studios" className="textLink light">
            Locate Us <BsArrowRight />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

const Showcase = () => {
  const { locations, banner } = useSiteContent();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // ensures Swiper only renders on client (Gatsby SSR fix)
  }, []);

  const data = useStaticQuery(graphql`
    query {
      allSanityShowcase(sort: { _createdAt: DESC }) {
        nodes {
          title
          description
          image {
            asset {
              gatsbyImageData(placeholder: BLURRED, layout: FULL_WIDTH)
            }
          }
        }
      }
    }
  `);

  const slides = data.allSanityShowcase.nodes.filter((sl) => sl.image && sl.image.asset);

  // Swiper renders in the browser only. Until it's ready, show the banner on its
  // own (same size and look) so the page appears instantly and doesn't jump.
  if (!isClient)
    return (
      <section className="showcase">
        <div className="staticSlide">
          {banner.show || !slides.length ? (
            <BranchSlide locations={locations} banner={banner} />
          ) : (
            <PhotoSlide slide={slides[0]} />
          )}
        </div>
      </section>
    );

  return (
    <section className="showcase">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        className="showcaseSwiper"
      >
        {/* Branch banner – always the first slide, styled like the studio's posters.
            Studio names/taglines come from src/data/locations.js */}
        {(banner.show || !slides.length) && (
          <SwiperSlide key="branches">
            <BranchSlide locations={locations} banner={banner} />
          </SwiperSlide>
        )}

        {slides.map((slide, index) => {
          return (
            <SwiperSlide key={index}>
              <PhotoSlide slide={slide} />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};

export default Showcase;
