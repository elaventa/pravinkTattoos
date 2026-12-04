import React, { useEffect, useState } from "react";
import { graphql, useStaticQuery, Link } from "gatsby";
import { GatsbyImage, getImage, StaticImage } from "gatsby-plugin-image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper";
import { BsArrowRight } from "react-icons/bs";
import { motion } from "framer-motion";
import locations from "../data/locations";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Showcase = () => {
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

  const slides = data.allSanityShowcase.nodes;

  // Swiper renders in the browser only; keep its space so the page does not jump
  if (!isClient) return <section className="showcase" aria-hidden="true" />;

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
        <SwiperSlide key="branches">
          <div className="branchSlide poster">
            <div className="paper">
              <StaticImage
                src="../images/decor/mountains.png"
                alt=""
                aria-hidden="true"
                placeholder="none"
                className="decor decorMountains"
              />
              <StaticImage
                src="../images/decor/leaves.png"
                alt=""
                aria-hidden="true"
                placeholder="none"
                className="decor decorLeaves"
              />
              <motion.div
                className="text"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <p className="eyebrow">Now open</p>
                <h1 className="display">
                  Agonda
                  <br />
                  <em>Beach</em>
                </h1>
                <span className="rule" />
                <p className="lede">
                  Our third studio in South Goa. Find us at the one nearest you.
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
              </motion.div>
            </div>
            <div className="photo">
              <StaticImage
                src="../images/studio/stencil-placement.jpg"
                alt="Prav Ink Tattoos artist placing a stencil on a client's arm"
                placeholder="blurred"
                layout="fullWidth"
                loading="eager"
                className="photoImg"
              />
            </div>
          </div>
        </SwiperSlide>

        {slides.map((slide, index) => {
          const bgImage = getImage(slide.image.asset);
          return (
            <SwiperSlide key={index}>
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
                    <Link to="#contact" className="btn light">
                      Contact Us <BsArrowRight />
                    </Link>
                    <Link to="/#studios" className="textLink light">
                      Locate Us <BsArrowRight />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};

export default Showcase;
