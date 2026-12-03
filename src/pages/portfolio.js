import React from "react";
import { Helmet } from "react-helmet";
import About from "../components/About";
import AboutTeam from "../components/AboutTeam";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar/Navbar";
import Team from "../components/Team";
import "../styles/index.scss";
import ogImg from "../images/ogImage.png"

const PortfolioPage = () => {
    return (
        <>
            <Helmet title="Our Artists | Prav Ink Tattoos, Goa">
                <meta name="description" content="We aim at customer satisfaction by delivering top class quality service & quality output. Make your body-art experience a positive one and a happy memory one would cherish always" />
                <meta name="image" content={ogImg} />
                <meta property="og:site_name" content="Prav Ink Tattoos" />
                <meta property="og:title" content="Prav Ink Tattoos" />
                <meta property="og:url" content="https://pravinktattoo.com/portfolio/" />
                <meta property="og:image" itemprop="image" content={ogImg} />
                <meta property="og:type" content="website" />
                <meta property="og:description" content="We aim at customer satisfaction by delivering top class quality service & quality output. Make your body-art experience a positive one and a happy memory one would cherish always" />
            </Helmet>
            <Navbar />
            <AboutTeam />
            <Team />
            <About />
            <Footer />
        </>
    );
};

export default PortfolioPage;
