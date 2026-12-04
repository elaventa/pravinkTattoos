import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet";
import About from "../components/About";
import Connect from "../components/Connect";
import HowTheyDo from "../components/HowTheyDo";
import Navbar from "../components/Navbar/Navbar";
import Reviews from "../components/Reviews";
import Showcase from "../components/Showcase";
import Works from "../components/Works";
import "../styles/index.scss";
import "swiper/scss";
import Footer from "../components/Footer";
import ogImg from "../images/ogImage.png";
import ReachUs from "../components/ReachUs/ReachUs";
import Piercing from "../components/Piercing/Piercing";
import FloatingSocial from "../components/FloatingSocial/FloatingSocial";
import Studios from "../components/Studios";
import HomeArtists from "../components/HomeArtists";
import StatsBar from "../components/StatsBar";
import StylesPortfolio from "../components/StylesPortfolio";
import Founder from "../components/Founder";
import Faq from "../components/Faq";
import CoverUps from "../components/CoverUps";
import { organizationSchema, SITE_URL } from "../data/locations";
import Intro from "../components/Intro/Intro";
import { consumeIntroRequest, INTRO_EVENT } from "../utils/intro";

// True while the page is hydrating after a full page load (the server-rendered
// HTML always includes the intro). Set in gatsby-browser.js.
const isHydrating = () =>
    typeof window === "undefined" || !window.__pravHydrated;


const IndexPage = ({ location }) => {
    // Intro plays: on a fresh visit, and whenever the logo is clicked.
    // It is skipped when arriving via a link to a section (e.g. /#studios).
    const [hydrating] = useState(isHydrating);
    const [intro, setIntro] = useState(() =>
        hydrating ? true : consumeIntroRequest()
    );

    useEffect(() => {
        if (hydrating) {
            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;
            // Returning visitors (seen it in the last 7 days) get the short
            // version: the cream screen simply lifts away.
            let returning = false;
            try {
                const seen = Number(window.localStorage.getItem("pravIntroSeen") || 0);
                returning = Date.now() - seen < 7 * 24 * 60 * 60 * 1000;
                window.localStorage.setItem("pravIntroSeen", String(Date.now()));
            } catch (e) {
                /* private mode etc. – just play it */
            }
            if (location?.hash || reduceMotion || returning) setIntro(false);
        }

        const replay = () => {
            window.scrollTo({ top: 0 });
            setIntro(true);
        };
        window.addEventListener(INTRO_EVENT, replay);
        return () => window.removeEventListener(INTRO_EVENT, replay);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const endIntro = useCallback(() => setIntro(false), []);

    return (
        <>
            <Helmet title="Prav Ink Tattoos | Tattoo Studios in Palolem & Agonda, Goa" htmlAttributes={{ lang: "en" }}>
                <meta
                    name="description"
                    content="We aim at customer satisfaction by delivering top class quality service & quality output. Make your body-art experience a positive one and a happy memory one would cherish always"
                />
                <meta name="image" content={ogImg} />
                <meta property="og:site_name" content="Prav Ink Tattoos" />
                <meta property="og:title" content="Prav Ink Tattoos" />
                <meta property="og:url" content={`${SITE_URL}/`} />
                <link rel="canonical" href={`${SITE_URL}/`} />
                <script type="application/ld+json">
                    {JSON.stringify(organizationSchema())}
                </script>
                <meta property="og:image" itemprop="image" content={ogImg} />
                <meta property="og:type" content="website" />
                <meta
                    property="og:description"
                    content="We aim at customer satisfaction by delivering top class quality service & quality output. Make your body-art experience a positive one and a happy memory one would cherish always"
                />
            </Helmet>
            <AnimatePresence>
                {intro && <Intro key="intro" onDone={endIntro} />}
            </AnimatePresence>
            <Navbar />
            <Showcase />
            <StatsBar />
            <StylesPortfolio />
            <Founder />
            <Studios />
            <HowTheyDo />
            <Works />
            <CoverUps />
            <HomeArtists />
            <Connect />
            <About />
            <Reviews />
            <Faq />
            <Piercing />
            <ReachUs />
            <Footer />
            <FloatingSocial />
        </>
    );
};

export default IndexPage;
