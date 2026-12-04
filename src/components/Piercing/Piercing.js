import { StaticImage } from "gatsby-plugin-image";
import React from "react";
import { BsArrowUpRight } from "react-icons/bs";
import "./Piercing.scss";

const Piercing = () => {
    return (
        <section className="piercingContainer">
            <div className="inner">
                <div className="image frame">
                    <StaticImage
                        placeholder="blurred"
                        layout="constrained"
                        src="../../images/piercing.png"
                        alt="Client with facial piercings"
                        quality={95}
                    />
                </div>

                <div className="right">
                    <p className="eyebrow">Also by our team · Piercing</p>
                    <h2 className="display">
                        Ready for a piercing adventure?
                        <em> Let's get you started now!</em>
                    </h2>
                    <span className="rule" />
                    <p className="lede">
                        Discover a world of piercing possibilities with our
                        skilled team of professionals, committed to providing
                        a safe, hygienic and personalized piercing experience.
                    </p>

                    <a
                        target="_blank"
                        rel="noreferrer"
                        href="https://palolempiercingshop.com"
                        className="btn"
                    >
                        Visit Website <BsArrowUpRight />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Piercing;
