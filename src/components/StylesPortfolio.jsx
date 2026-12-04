import React from "react";
import { Link, graphql, useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import { BsArrowRight } from "react-icons/bs";
import { useSiteContent } from "../data/useSiteContent";
import { resolvePhoto } from "../utils/sanityImage";
import { BRAND } from "../data/locations";

// "Tattoo Portfolio" – one tile per style (editable in Sanity: Tattoo styles).
// The built-in photos are posters (text on the left, tattoo on the right), so
// those tiles are cropped towards the tattoo; uploaded photos use their hotspot.
const StylesPortfolio = () => {
    const { styles } = useSiteContent();
    const data = useStaticQuery(graphql`
        query StyleTiles {
            allFile(
                filter: { sourceInstanceName: { eq: "images" }, relativeDirectory: { eq: "branch-work" } }
            ) {
                nodes {
                    base
                    childImageSharp {
                        gatsbyImageData(width: 520, placeholder: BLURRED)
                    }
                }
            }
        }
    `);
    const byName = Object.fromEntries(data.allFile.nodes.map((n) => [n.base, n]));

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
                <ul className="tiles">
                    {styles.map((s, i) => {
                        const photo = resolvePhoto(s.tile || s.images[0], byName, {
                            width: 520,
                            position: s.tilePos || "72% 50%",
                        });
                        return (
                            <li key={s.slug}>
                                <Link to={`/tattoos/${s.slug}/`} className="tile">
                                    <div className="tileFrame">
                                        {photo && (
                                            <GatsbyImage
                                                image={photo.image}
                                                alt={`${s.title} by ${BRAND}`}
                                                objectPosition={photo.position}
                                                className="tileImg"
                                            />
                                        )}
                                    </div>
                                    <span className="tileLabel">
                                        <span className="num">{String(i + 1).padStart(2, "0")}</span>
                                        {s.title}
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default StylesPortfolio;
