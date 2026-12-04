import React, { useEffect, useRef, useState } from "react";
import { StaticImage } from "gatsby-plugin-image";
import { motion, useScroll, useSpring } from "framer-motion";

// Fine-line icons, drawn like flash-sheet linework
const Icon = ({ name }) => {
    const common = {
        width: 30,
        height: 30,
        viewBox: "0 0 32 32",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.3,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
    };
    switch (name) {
        case "consult": // two speech bubbles
            return (
                <svg {...common}>
                    <path d="M4 7.5h15a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-8l-4.5 3.5v-3.5H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z" />
                    <path d="M23.5 12H28a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2h-1.5V26l-4-3.5h-6.5a2 2 0 0 1-2-2" />
                    <path d="M7 13h9M7 15.8h6" />
                </svg>
            );
        case "design": // sketch paper + pencil
            return (
                <svg {...common}>
                    <path d="M5 4h15l5 5v19H5z" />
                    <path d="M20 4v5h5" />
                    <path d="M9.5 21c2-5 4-7.5 6-7.5s1.5 3 3.5 3" />
                    <circle cx="12" cy="11" r="1.6" />
                    <path d="M23.5 27.5l6-11 1.5.8-6 11-2 .8z" />
                </svg>
            );
        case "ink": // tattoo pen machine
            return (
                <svg {...common}>
                    <path d="M21.5 3.5l7 7-3 3-7-7z" />
                    <path d="M18.5 6.5l7 7-9.5 9.5-7-7z" />
                    <path d="M9 16l7 7-3 1.5-5.5-5.5z" />
                    <path d="M7.5 19.5L3 28.5l9-4.5" />
                    <path d="M3 28.5l2.3-2.3" />
                </svg>
            );
        default: // aftercare: drop + leaf
            return (
                <svg {...common}>
                    <path d="M12 3.5s-6.5 7.6-6.5 12.3A6.5 6.5 0 0 0 12 22.3a6.5 6.5 0 0 0 6.5-6.5C18.5 11.1 12 3.5 12 3.5z" />
                    <path d="M9 16.5a3 3 0 0 0 3 3" />
                    <path d="M18 28.5c1-5 4.5-8 11-8.5-.5 6.5-4.5 9.5-11 8.5z" />
                    <path d="M18 28.5c2.5-3 5-4.8 8-6" />
                </svg>
            );
    }
};

const steps = [
    {
        icon: "consult",
        title: "Consulting our expert",
        text: "The first step is to schedule a consultation with one of our artists. This can be done in person at our studio or over the phone/email. During the consultation, we'll discuss your tattoo idea, placement on the body, size, and any other details. We'll also provide you with information on aftercare and answer any questions you may have.",
    },
    {
        icon: "design",
        title: "Customizing your tattoo design",
        text: "If you have a specific design in mind, we'll work with you to refine the details and come up with a final design that you love. If you're not sure what you want, our artists can provide you with design options to choose from.",
    },
    {
        icon: "ink",
        title: "Get inked",
        text: "The tattoo process usually takes several hours, depending on the size and complexity of the design. Our artists will work carefully and professionally to create a beautiful tattoo that you'll be proud to show off.",
    },
    {
        icon: "care",
        title: "After Care",
        text: "After the tattoo is complete, we'll provide you with instructions on how to care for your new tattoo as it heals. It's important to follow these instructions to ensure that your tattoo heals properly and looks its best.",
    },
];

// One photo per step (StaticImage needs literal paths, so they're listed here)
const stepPhotos = [
    <StaticImage
        key="p1"
        src="../images/studio/consultation.jpg"
        alt="Artist discussing tattoo placement with a client at Prav Ink Tattoos"
        placeholder="blurred"
        loading="eager"
        className="stepImg"
    />,
    <StaticImage
        key="p2"
        src="../images/studio/stencil-placement.jpg"
        alt="Artist placing a custom design stencil on a client's arm"
        placeholder="blurred"
        loading="eager"
        className="stepImg"
    />,
    <StaticImage
        key="p3"
        src="../images/studio/client-in-chair.jpg"
        alt="Client relaxing in the chair while getting tattooed at Prav Ink Tattoos"
        placeholder="blurred"
        loading="eager"
        className="stepImg"
    />,
    <StaticImage
        key="p4"
        src="../images/branch-work/om-fine-line-tattoo.jpg"
        alt="Happy client showing her healed fine-line tattoo"
        placeholder="blurred"
        loading="eager"
        className="stepImg"
    />,
];

const HowTheyDo = () => {
    const listRef = useRef(null);
    const stepRefs = useRef([]);
    const [active, setActive] = useState(0);

    // Ink line fills as the visitor scrolls through the steps
    const { scrollYProgress } = useScroll({
        target: listRef,
        offset: ["start 65%", "end 55%"],
    });
    const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    // The step crossing the middle of the screen becomes the active one
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(Number(e.target.dataset.i));
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        stepRefs.current.forEach((el) => el && io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <section className="howTheyDo">
            <StaticImage
                src="../images/decor/leaves.png"
                alt=""
                aria-hidden="true"
                placeholder="none"
                className="decor decorLeaves"
            />
            <div className="inner">
                <header className="processHead">
                    <div>
                        <p className="eyebrow">The way we do things</p>
                        <h2 className="display">
                            Getting a tattoo has never been so
                            <em> simple and easy</em>
                        </h2>
                        <span className="rule" />
                    </div>
                    <p className="lede">
                        Do you find the process of getting a tattoo
                        intimidating? Choosing a right tattoo studio in Goa or
                        the right tattoo artist for that matter can be
                        confusing, finding a great tattoo design at the best
                        price could be chaotic and tiring. Let us take care of
                        everything.
                    </p>
                </header>

                <div className="processBody">
                    {/* Sticky photo that changes with the active step (desktop) */}
                    <div className="stage" aria-hidden="true">
                        <div className="stageFrame frame">
                            {stepPhotos.map((img, i) => (
                                <div
                                    key={i}
                                    className={`stagePhoto ${i === active ? "on" : ""}`}
                                >
                                    {img}
                                </div>
                            ))}
                        </div>
                        <div className="stageCaption">
                            <span className="num">0{active + 1}</span>
                            <span className="sep" />
                            <span>{steps[active].title}</span>
                        </div>
                    </div>

                    {/* Steps with the ink progress line */}
                    <ol className="steps" ref={listRef}>
                        <span className="track" aria-hidden="true">
                            <motion.span className="trackFill" style={{ scaleY: fill }} />
                        </span>
                        {steps.map((s, i) => (
                            <li
                                key={s.title}
                                className={`step ${i <= active ? "reached" : ""} ${i === active ? "current" : ""}`}
                                data-i={i}
                                ref={(el) => (stepRefs.current[i] = el)}
                            >
                                <span className="node">
                                    <Icon name={s.icon} />
                                </span>
                                <div className="stepBody">
                                    <p className="stepNum">
                                        Step <span className="num">0{i + 1}</span>
                                    </p>
                                    <h3>{s.title}</h3>
                                    <p className="stepText">{s.text}</p>
                                    <div className="stepPhoto frame">{stepPhotos[i]}</div>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
};

export default HowTheyDo;
