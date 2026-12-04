import React from "react";
import "./ReachUs.scss";
import BookingForm from "./BookingForm";
import { BsInstagram, BsWhatsapp } from "react-icons/bs";
import { EMAIL, INSTAGRAM, PHONE, PHONE_DISPLAY, WHATSAPP } from "../../data/locations";

const ReachUs = () => {
    return (
        <section id="contact" className="section reachUsContainer">
            <div className="inner">
                <div className="left">
                    <p className="eyebrow">Plan your tattoo</p>
                    <h2 className="display">
                        Tell us your <em>idea</em>
                    </h2>
                    <span className="rule" />
                    <p className="lede">
                        Answer four quick questions and we’ll turn them into a
                        WhatsApp message to the studio – an artist replies with
                        ideas and a quote. Prefer to talk? Call us any time.
                    </p>

                    <dl className="details">
                        <div className="row">
                            <dt>Email</dt>
                            <dd>
                                <a href={`mailto:${EMAIL}`}>
                                    {EMAIL}
                                </a>
                            </dd>
                        </div>
                        <div className="row">
                            <dt>Phone</dt>
                            <dd>
                                <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
                            </dd>
                        </div>
                        <div className="row">
                            <dt>Social</dt>
                            <dd className="icons">
                                <a
                                    target="_blank"
                                    rel="noreferrer"
                                    href={INSTAGRAM}
                                    aria-label="Instagram"
                                >
                                    <BsInstagram />
                                </a>
                                <a
                                    target="_blank"
                                    rel="noreferrer"
                                    href={WHATSAPP}
                                    aria-label="WhatsApp"
                                >
                                    <BsWhatsapp />
                                </a>
                            </dd>
                        </div>
                    </dl>
                </div>

                <div className="right">
                    <BookingForm />
                </div>
            </div>
        </section>
    );
};

export default ReachUs;
