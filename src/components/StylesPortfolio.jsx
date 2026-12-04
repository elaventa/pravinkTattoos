import React from "react";
import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import { BsArrowRight } from "react-icons/bs";

// "Tattoo Portfolio" – one tile per style, using the studio's real work.
// The images are posters (text on the left, tattoo on the right), so each
// tile is cropped towards the tattoo.
const tile = (img, title) => ({ img, title });

const styles = [
    tile(
        <StaticImage src="../images/branch-work/fine-line-hand-tattoo.jpg" alt="Fine line tattoo by Prav Ink Tattoos" objectPosition="72% 50%" className="tileImg" placeholder="blurred" />,
        "Fine Line Tattoos"
    ),
    tile(
        <StaticImage src="../images/branch-work/celestial-dotwork-tattoo.jpg" alt="Delicate dotwork tattoo by Prav Ink Tattoos" objectPosition="75% 50%" className="tileImg" placeholder="blurred" />,
        "Delicate Dotwork"
    ),
    tile(
        <StaticImage src="../images/branch-work/sacred-geometry-tattoo.jpg" alt="Mandala and sacred geometry tattoo by Prav Ink Tattoos" objectPosition="75% 50%" className="tileImg" placeholder="blurred" />,
        "Mandala & Geometric"
    ),
    tile(
        <StaticImage src="../images/branch-work/lord-shiva-tattoo.jpg" alt="Black and grey Lord Shiva tattoo by Prav Ink Tattoos" objectPosition="75% 50%" className="tileImg" placeholder="blurred" />,
        "Black & Grey Tattoos"
    ),
    tile(
        <StaticImage src="../images/branch-work/ganesha-fine-line-tattoo.jpg" alt="Spiritual Ganesha tattoo by Prav Ink Tattoos" objectPosition="75% 50%" className="tileImg" placeholder="blurred" />,
        "Spiritual & Symbolic"
    ),
    tile(
        <StaticImage src="../images/branch-work/ganesha-sleeve-tattoo.jpg" alt="Custom sleeve tattoo by Prav Ink Tattoos" objectPosition="72% 50%" className="tileImg" placeholder="blurred" />,
        "Custom Tattoos"
    ),
];

const StylesPortfolio = () => (
    <section className="stylesPortfolio">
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
                {styles.map((s, i) => (
                    <li key={s.title}>
                        <Link to="/category" className="tile">
                            <div className="tileFrame">{s.img}</div>
                            <span className="tileLabel">
                                <span className="num">0{i + 1}</span>
                                {s.title}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default StylesPortfolio;
