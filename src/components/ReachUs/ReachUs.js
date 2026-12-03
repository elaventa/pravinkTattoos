import React from "react";
import "./ReachUs.scss";
import { useForm, ValidationError } from "@formspree/react";
import { BsArrowRight, BsInstagram, BsWhatsapp } from "react-icons/bs";

const ReachUs = () => {
    const [state, handleSubmit] = useForm("mnqyplkq");

    return (
        <section id="contact" className="section reachUsContainer">
            <div className="inner">
                <div className="left">
                    <p className="eyebrow">Get in touch</p>
                    <h2 className="display">
                        Reach out <em>to us</em>
                    </h2>
                    <span className="rule" />
                    <p className="lede">
                        We are here to help! Our dedicated team is ready to
                        provide you with the support you need.
                    </p>

                    <dl className="details">
                        <div className="row">
                            <dt>Email</dt>
                            <dd>
                                <a href="mailto:pravinkhavadiya@gmail.com">
                                    pravinkhavadiya@gmail.com
                                </a>
                            </dd>
                        </div>
                        <div className="row">
                            <dt>Phone</dt>
                            <dd>
                                <a href="tel:+919921209571">+91 99212 09571</a>
                            </dd>
                        </div>
                        <div className="row">
                            <dt>Social</dt>
                            <dd className="icons">
                                <a
                                    target="_blank"
                                    rel="noreferrer"
                                    href="https://instagram.com/pravinktattoos"
                                    aria-label="Instagram"
                                >
                                    <BsInstagram />
                                </a>
                                <a
                                    target="_blank"
                                    rel="noreferrer"
                                    href="https://wa.me/+919921209571"
                                    aria-label="WhatsApp"
                                >
                                    <BsWhatsapp />
                                </a>
                            </dd>
                        </div>
                    </dl>
                </div>

                <div className="right">
                    {state.succeeded ? (
                        <div className="thanks">
                            <p className="eyebrow">Message sent</p>
                            <h3 className="display">
                                Thanks for <em>contacting us!</em>
                            </h3>
                            <span className="rule" />
                            <p className="lede">
                                We'll get back to you soon. For a faster reply,
                                message us on WhatsApp.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <label>
                                <span>Name</span>
                                <input type="text" placeholder="Your name" name="name" required />
                            </label>
                            <ValidationError prefix="Name" field="name" errors={state.errors} />
                            <label>
                                <span>Email</span>
                                <input type="email" placeholder="you@example.com" name="email" required />
                            </label>
                            <ValidationError prefix="Email" field="email" errors={state.errors} />
                            <label>
                                <span>Message</span>
                                <textarea
                                    rows="5"
                                    placeholder="Tell us about your tattoo idea, size, placement and dates"
                                    name="message"
                                    required
                                ></textarea>
                            </label>
                            <ValidationError prefix="Message" field="message" errors={state.errors} />
                            <button disabled={state.submitting} className="btn" type="submit">
                                {state.submitting ? "Sending…" : "Submit"}
                                <BsArrowRight />
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ReachUs;
