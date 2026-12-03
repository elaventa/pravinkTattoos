import React, { useState } from "react";
import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import Masonry from "react-masonry-css";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer";
import "../styles/index.scss";
import { Helmet } from "react-helmet";

const GalleryPage = () => {
  const data = useStaticQuery(graphql`
    query GalleryImages {
      allSanityTattooCategory(sort: {_createdAt: ASC}) {
        nodes { _id title }
      }
      allSanityGalleryImage(sort: {_createdAt: DESC}) {
        nodes {
          id
          image { asset { gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED) } }
          categories { _id title }
        }
      }
    }
  `);

  const categories = data.allSanityTattooCategory.nodes;
  const images = data.allSanityGalleryImage.nodes;

  const [activeTab, setActiveTab] = useState(categories[0]?._id || null);

  const filteredImages = images.filter(img =>
    img.categories?.some(cat => cat._id === activeTab)
  );

  const breakpointColumnsObj = {
    default: 4,
    1200: 3,
    800: 2,
    500: 1
  };

  return (
    <>
      <Helmet title="Tattoo Gallery | Prav Ink Tattoos, Goa">
        <meta name="description" content="Browse fine-line, dot-work, black & grey and colour tattoos by Prav Ink Tattoos – three studios in Palolem & Agonda, South Goa." />
        <link rel="canonical" href="https://pravinktattoo.com/category/" />
      </Helmet>
      <Navbar />
      <section className="categoryGallery">
        {/* Page Title */}
        <header className="sectionHead center galleryHead">
          <p className="eyebrow">Real art · Real stories</p>
          <h1 className="display">
            Our Tattoo <em>Gallery</em>
          </h1>
          <span className="rule" />
        </header>

        {/* Tabs */}
        <div className="tabsWrapper">
          <div className="tabs">
            {categories.map(cat => (
              <button
                key={cat._id}
                className={`tabBtn ${activeTab === cat._id ? "active" : ""}`}
                onClick={() => setActiveTab(cat._id)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Gallery */}
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="my-masonry-grid"
          columnClassName="my-masonry-grid_column"
        >
          {filteredImages.map((imgItem, idx) => {
            const img = getImage(imgItem.image.asset);
            return (
              <div className="galleryCard frame" key={imgItem.id + idx}>
                <GatsbyImage image={img} alt={`${categories.find((c) => c._id === activeTab)?.title || "Tattoo"} tattoo by Prav Ink Tattoos, Goa`} className="tattooImg" />
              </div>
            );
          })}
        </Masonry>
      </section>
      <Footer />
    </>
  );
};

export default GalleryPage;
