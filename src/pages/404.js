import * as React from "react";
import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import { BsArrowRight } from "react-icons/bs";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer";
import "../styles/index.scss";

const NotFoundPage = () => {
    return (
        <>
            <Navbar />
            <main className="notFound">
                <StaticImage
                    src="../images/decor/mountains.png"
                    alt=""
                    aria-hidden="true"
                    placeholder="none"
                    className="decor decorMountains"
                />
                <div className="text">
                    <p className="eyebrow">Error 404</p>
                    <h1 className="display">
                        Page <em>not found</em>
                    </h1>
                    <span className="rule" />
                    <p className="lede">
                        Sorry, we couldn't find what you were looking for.
                    </p>
                    <Link to="/" className="btn">
                        Back to home <BsArrowRight />
                    </Link>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default NotFoundPage;

export const Head = () => <title>Page not found | Prav Ink Tattoos</title>;
