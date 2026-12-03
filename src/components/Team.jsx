import { StaticImage } from "gatsby-plugin-image";
import React from "react";

// Images must be listed literally for StaticImage, so each card is written out.
const Card = ({ image, name, years, specialization, highlight }) => (
    <article className={`teamCard ${highlight ? "highlight" : ""}`}>
        <div className="frame">{image}</div>
        <div className="content">
            <p className="eyebrow">{years} years experience</p>
            <h3 className="name">{name}</h3>
            <span className="rule" />
            <p className="spec">{specialization}</p>
        </div>
    </article>
);

const Team = () => {
    return (
        <section className="teamSection">
            <div className="inner">
                <header className="sectionHead center">
                    <p className="eyebrow">Meet the artists</p>
                    <h2 className="display">
                        Our <em>Team</em>
                    </h2>
                    <span className="rule" />
                </header>

                <div className="lead">
                    <Card
                        highlight
                        name="Pravin"
                        years="14"
                        specialization="Delicate outlines and dot work + hyper realistic black and gray tattoos"
                        image={
                            <StaticImage
                                placeholder="blurred"
                                layout="constrained"
                                src="../images/team/pravin.png"
                                alt="Pravin, lead tattoo artist at Prav Ink Tattoos"
                            />
                        }
                    />
                </div>

                <div className="grid">
                    <Card
                        name="Vicky Wale"
                        years="7"
                        specialization="All rounder"
                        image={
                            <StaticImage
                                placeholder="blurred"
                                layout="constrained"
                                src="../images/team/vicky.png"
                                alt="Vicky Wale, tattoo artist"
                            />
                        }
                    />
                    <Card
                        name="Rohan Waghela"
                        years="7"
                        specialization="All rounder"
                        image={
                            <StaticImage
                                placeholder="blurred"
                                layout="constrained"
                                src="../images/team/rohan.png"
                                alt="Rohan Waghela, tattoo artist"
                            />
                        }
                    />
                    <Card
                        name="Rutvik Khavdiya"
                        years="5"
                        specialization="All rounder"
                        image={
                            <StaticImage
                                placeholder="blurred"
                                layout="constrained"
                                src="../images/team/rutvik.png"
                                alt="Rutvik Khavdiya, tattoo artist"
                            />
                        }
                    />
                </div>
            </div>
        </section>
    );
};

export default Team;
