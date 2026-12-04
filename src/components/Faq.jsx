import React, { useState } from "react";
import { Link } from "gatsby";
import { Helmet } from "react-helmet";
import { BsArrowRight, BsPlus } from "react-icons/bs";
import { useSiteContent } from "../data/useSiteContent";

/**
 * FAQ accordion. Questions come from src/data/siteData.js, or from Sanity
 * Studio (FAQ documents) if the client has added any. Also outputs FAQPage
 * structured data so Google can show the answers in search results.
 */
const Faq = ({ limit, title = true }) => {
    const { faq } = useSiteContent();
    const items = limit ? faq.slice(0, limit) : faq;
    const [open, setOpen] = useState(0);

    const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };

    return (
        <section id="faq" className="faqSection">
            <Helmet>
                <script type="application/ld+json">{JSON.stringify(schema)}</script>
            </Helmet>
            <div className="inner">
                {title && (
                    <header className="faqHead">
                        <p className="eyebrow">Good to know</p>
                        <h2 className="display">
                            Questions, <em>answered</em>
                        </h2>
                        <span className="rule" />
                        <p className="lede">
                            Everything first-timers (and returning clients) ask
                            us. Something else on your mind? Message us on
                            WhatsApp.
                        </p>
                        <Link to="/aftercare/" className="textLink">
                            Read the aftercare guide <BsArrowRight />
                        </Link>
                    </header>
                )}
                <ul className="faqList">
                    {items.map((f, i) => {
                        const isOpen = open === i;
                        const id = `faq-${i}`;
                        return (
                            <li key={f.q} className={isOpen ? "open" : ""}>
                                <h3>
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={id}
                                        onClick={() => setOpen(isOpen ? -1 : i)}
                                    >
                                        <span className="num">0{i + 1}</span>
                                        <span className="q">{f.q}</span>
                                        <BsPlus className="icon" aria-hidden="true" />
                                    </button>
                                </h3>
                                <div id={id} className="answer" role="region" hidden={!isOpen}>
                                    <p>{f.a}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default Faq;
