import { GatsbyImage, StaticImage } from "gatsby-plugin-image";
import React from "react";
import { Link } from "gatsby";
import { useSiteContent, artistSlug } from "../data/useSiteContent";
import { sanityImage, hotspotPosition } from "../utils/sanityImage";

// Images must be listed literally for StaticImage, so each card is written out.
const Card = ({ image, name, years, specialization, highlight }) => (
    <article className={`teamCard ${highlight ? "highlight" : ""}`}>
        <div className="frame">{image}</div>
        <div className="content">
            <p className="eyebrow">{years ? `${years} years experience` : "Tattoo artist"}</p>
            <h3 className="name">{name}</h3>
            <span className="rule" />
            <p className="spec">{specialization}</p>
        </div>
    </article>
);

// Once artists are added in Sanity Studio, the team comes from there.
const StudioTeam = ({ artists }) => {
    const card = (a, highlight) => {
        const inner = (
            <Card
                highlight={highlight}
                name={a.name || "Resident Artist"}
                years={a.years}
                specialization={a.styles || a.role}
                image={
                    <GatsbyImage
                        image={sanityImage(a.photo, { width: highlight ? 700 : 500 })}
                        alt={`${a.name || "Tattoo artist"}, tattoo artist at Prav Ink Tattoos`}
                        objectPosition={hotspotPosition(a.photo, "50% 30%")}
                    />
                }
            />
        );
        return artistSlug(a) ? (
            <Link key={a.key} to={`/artists/${artistSlug(a)}/`} className="teamLink">
                {inner}
            </Link>
        ) : (
            <React.Fragment key={a.key}>{inner}</React.Fragment>
        );
    };
    const [lead, ...rest] = artists;
    return (
        <>
            <div className="lead">{card(lead, true)}</div>
            {rest.length > 0 && <div className="grid">{rest.map((a) => card(a, false))}</div>}
        </>
    );
};

const Team = () => {
    const { artists } = useSiteContent();
    const fromStudio = artists.length > 0 && artists.every((a) => a.photo);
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

                {fromStudio ? (
                    <StudioTeam artists={artists} />
                ) : (
                    <>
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
                    </>
                )}
            </div>
        </section>
    );
};

export default Team;
