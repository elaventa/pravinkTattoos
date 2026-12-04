import { StaticImage } from "gatsby-plugin-image";
import React from "react";

const AboutTeam = () => {
    return (
        <section className="aboutTeam">
            <StaticImage
                src="../images/decor/mountains.png"
                alt=""
                aria-hidden="true"
                placeholder="none"
                className="decor decorMountains"
            />
            <div className="inner">
                <div className="contentWrapper">
                    <p className="eyebrow">Tattoo artist portfolio</p>
                    <h1 className="display">
                        Our Dedicated Team
                        <em> of Artists</em>
                    </h1>
                    <span className="rule" />
                    <p className="lede">
                        At our tattoo studio, we are proud to have a team of
                        highly talented and professional artists. Each of our
                        artists brings their own unique style and expertise to
                        the table, ensuring that we can create a wide range of
                        tattoo designs to meet the needs and preferences of our
                        clients.
                    </p>
                </div>
                <div className="image frame">
                    <StaticImage
                        placeholder="blurred"
                        layout="constrained"
                        src="../images/studio/consultation.jpg"
                        alt="Prav Ink Tattoos artist with a client in the studio"
                        className="img"
                    />
                </div>
            </div>
        </section>
    );
};

export default AboutTeam;
