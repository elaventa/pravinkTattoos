import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import ArtistShowcase from "./ArtistShowcase/ArtistShowcase";
import { useSiteContent } from "../data/useSiteContent";

// Home-page "Meet the artists" section, using the same expanding gallery
// as the studio pages. Artist details live in src/data/locations.js (ARTISTS).
const HomeArtists = () => {
    const { founder, years } = useSiteContent();
    const data = useStaticQuery(graphql`
        query HomeArtistPhotos {
            artists: allFile(
                filter: {
                    sourceInstanceName: { eq: "images" }
                    relativeDirectory: { eq: "artists" }
                }
            ) {
                nodes {
                    base
                    childImageSharp {
                        gatsbyImageData(width: 800, placeholder: BLURRED)
                    }
                }
            }
        }
    `);

    return (
        <section id="artists" className="homeArtists">
            <div className="inner">
                <header className="sectionHead withActions">
                    <div>
                        <p className="eyebrow">Meet the artists</p>
                        <h2 className="display">
                            The Hands <em>Behind the Ink</em>
                        </h2>
                        <span className="rule" />
                    </div>
                    <p className="lede">
                        Led by {founder.name} – {years} years in fine-line,
                        delicate dot-work and black & grey realism. Tap an
                        artist to see their style and book a session.
                    </p>
                </header>

                <ArtistShowcase photos={data.artists.nodes} />
            </div>
        </section>
    );
};

export default HomeArtists;
