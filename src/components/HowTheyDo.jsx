import React from "react";
import { StaticImage } from "gatsby-plugin-image";

const steps = [
    {
        title: "Consulting our expert",
        text: "The first step is to schedule a consultation with one of our artists. This can be done in person at our studio or over the phone/email. During the consultation, we'll discuss your tattoo idea, placement on the body, size, and any other details. We'll also provide you with information on aftercare and answer any questions you may have.",
    },
    {
        title: "Customizing your tattoo design",
        text: "If you have a specific design in mind, we'll work with you to refine the details and come up with a final design that you love. If you're not sure what you want, our artists can provide you with design options to choose from.",
    },
    {
        title: "Get inked",
        text: "The tattoo process usually takes several hours, depending on the size and complexity of the design. Our artists will work carefully and professionally to create a beautiful tattoo that you'll be proud to show off.",
    },
    {
        title: "After Care",
        text: "After the tattoo is complete, we'll provide you with instructions on how to care for your new tattoo as it heals. It's important to follow these instructions to ensure that your tattoo heals properly and looks its best.",
    },
];

const HowTheyDo = () => {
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
                <header className="intro">
                    <p className="eyebrow">The way we do things</p>
                    <h2 className="display">
                        Getting a tattoo has never been so
                        <em> simple and easy</em>
                    </h2>
                    <span className="rule" />
                    <p className="lede">
                        Do you find the process of getting a tattoo
                        intimidating? Choosing a right tattoo studio in Goa or
                        the right tattoo artist for that matter can be
                        confusing, finding a great tattoo design at the best
                        price could be chaotic and tiring. Let us take care of
                        everything.
                    </p>
                </header>

                <ol className="steps">
                    {steps.map((s, i) => (
                        <li className="step" key={s.title}>
                            <span className="num">0{i + 1}</span>
                            <div>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default HowTheyDo;
