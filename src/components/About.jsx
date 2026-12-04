import { StaticImage } from "gatsby-plugin-image";
import React from "react";

const About = () => {
    return (
        <section className="about">
            <div className="inner">
                <div className="contentWrapper">
                    <p className="eyebrow">Hygiene · Comfort · Respect</p>
                    <h2 className="display">
                        A Safe and Comfortable Space for
                        <em> Women's Tattooing Needs</em>
                    </h2>
                    <span className="rule" />
                    <p className="lede">
                        Our tattoo studio is a safe and comfortable space for
                        women's tattooing needs. We follow strict hygienic
                        protocols and use single-use needles to ensure a
                        hygienic experience. Our team is dedicated to providing
                        an inclusive and professional atmosphere for all
                        clients, and we respect boundaries throughout the
                        tattooing process.
                    </p>
                    <ul className="points">
                        <li>Single-use needles</li>
                        <li>Strict hygiene protocols</li>
                        <li>Inclusive, respectful artists</li>
                    </ul>
                </div>
                <div className="image frame">
                    <StaticImage
                        placeholder="blurred"
                        layout="constrained"
                        src="../images/studio/client-in-chair.jpg"
                        alt="Smiling client getting tattooed at Prav Ink Tattoos"
                        width={700}
                    />
                </div>
            </div>
        </section>
    );
};

export default About;
