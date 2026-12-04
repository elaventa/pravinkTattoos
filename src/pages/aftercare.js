import React from "react";
import { Link } from "gatsby";
import { Helmet } from "react-helmet";
import { BsArrowRight, BsPrinter, BsWhatsapp } from "react-icons/bs";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer";
import FloatingSocial from "../components/FloatingSocial/FloatingSocial";
import { SITE_URL, bookingUrl } from "../data/locations";
import "../styles/index.scss";

// General aftercare guidance. Your artist's own instructions always come first.
const phases = [
    {
        when: "First few hours",
        title: "Leave the wrap on",
        points: [
            "Keep the covering your artist applied on for as long as they told you.",
            "Wash your hands before you touch your new tattoo – every time.",
        ],
    },
    {
        when: "Days 1 – 3",
        title: "Wash gently, keep it clean",
        points: [
            "Remove the wrap and wash the tattoo gently with lukewarm water and a mild, unscented soap, using your fingertips.",
            "Pat it dry with a clean paper towel – don't rub, and don't use a shared towel.",
            "Apply a very thin layer of the aftercare cream your artist recommends. Too much cream suffocates the skin.",
            "Wash and moisturise like this 2–3 times a day.",
        ],
    },
    {
        when: "Days 4 – 14",
        title: "Peeling and itching",
        points: [
            "Light flaking and itching are normal – it's the skin healing.",
            "Don't pick, peel or scratch. Gently tap the area instead, and keep moisturising lightly.",
            "Wear loose, clean clothing over the tattoo so it doesn't rub.",
        ],
    },
    {
        when: "Weeks 2 – 4",
        title: "Finishing the heal",
        points: [
            "The surface may look healed before the deeper skin is – keep looking after it until there's no shine or flaking left.",
            "Once it's fully healed, protect it with a high-SPF sunscreen every time it's in the sun, to keep the lines sharp for years.",
        ],
    },
];

const avoid = [
    "Swimming in the sea, pools or hot tubs until it's healed (usually 2–3 weeks)",
    "Direct sun on the fresh tattoo – keep it covered with loose clothing or in the shade",
    "Sand, sunbathing and sweaty gym sessions for the first days",
    "Long soaks in baths – quick showers are fine",
    "Picking, scratching or peeling flakes",
    "Applying sunscreen on a fresh, unhealed tattoo",
];

const AftercarePage = () => {
    const title = "Tattoo Aftercare Guide | Prav Ink Tattoos, Goa";
    const description =
        "How to look after a new tattoo in Goa's sun and sea – a simple day-by-day aftercare guide from Prav Ink Tattoos, Palolem & Agonda.";
    return (
        <>
            <Helmet title={title} htmlAttributes={{ lang: "en" }}>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE_URL}/aftercare/`} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
            </Helmet>
            <Navbar />
            <main className="aftercarePage">
                <header className="acHero">
                    <p className="eyebrow">After your session</p>
                    <h1 className="display">
                        Tattoo <em>Aftercare</em>
                    </h1>
                    <span className="rule" />
                    <p className="lede">
                        A new tattoo is a healing wound – and Goa's sun, sand
                        and sea make aftercare extra important. Follow these
                        steps and your tattoo will heal clean and sharp.
                        Your artist's own instructions always come first.
                    </p>
                    <button type="button" className="textLink printBtn" onClick={() => window.print()}>
                        <BsPrinter /> Print this guide
                    </button>
                </header>

                <ol className="phases">
                    {phases.map((p, i) => (
                        <li key={p.title} className="phase">
                            <span className="num">0{i + 1}</span>
                            <div>
                                <p className="eyebrow">{p.when}</p>
                                <h2>{p.title}</h2>
                                <ul>
                                    {p.points.map((t) => (
                                        <li key={t}>{t}</li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ol>

                <section className="avoid">
                    <h2 className="display">
                        Until it's healed, <em>avoid</em>
                    </h2>
                    <ul>
                        {avoid.map((t) => (
                            <li key={t}>{t}</li>
                        ))}
                    </ul>
                </section>

                <section className="warning">
                    <h2>When to get help</h2>
                    <p>
                        Some redness and tenderness for the first few days is
                        normal. If you notice spreading redness, increasing
                        pain or swelling, pus, a bad smell, red streaks, or a
                        fever, see a doctor – and let us know too.
                    </p>
                </section>

                <section className="acCta">
                    <p className="lede">Questions while it heals? We're happy to help.</p>
                    <div className="actions">
                        <a
                            href={bookingUrl("Hi! I have a question about my tattoo aftercare.")}
                            target="_blank"
                            rel="noreferrer"
                            className="btn"
                        >
                            <BsWhatsapp /> Ask on WhatsApp
                        </a>
                        <Link to="/#faq" className="textLink">
                            More questions <BsArrowRight />
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
            <FloatingSocial />
        </>
    );
};

export default AftercarePage;
