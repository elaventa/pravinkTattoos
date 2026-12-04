import React, { useMemo, useState } from "react";
import { BsArrowLeft, BsArrowRight, BsWhatsapp, BsCheck2 } from "react-icons/bs";
import { useSiteContent } from "../../data/useSiteContent";
import { bookingUrl } from "../../data/locations";
import { track } from "../../utils/track";

const STYLE_OPTIONS = [
    "Fine line",
    "Dotwork",
    "Mandala & geometric",
    "Black & grey",
    "Spiritual & symbolic",
    "Colour",
    "Not sure yet",
];
const PLACEMENTS = [
    "Forearm",
    "Upper arm / shoulder",
    "Wrist / hand",
    "Back",
    "Chest / ribs",
    "Leg / thigh",
    "Ankle / foot",
    "Neck / behind ear",
    "Other",
];
const SIZES = [
    { v: "Tiny", d: "under 5 cm" },
    { v: "Small", d: "5 – 10 cm" },
    { v: "Medium", d: "10 – 20 cm" },
    { v: "Large / sleeve", d: "20 cm +" },
];

const STEPS = ["Style", "Placement", "Your idea", "Your name"];

const Chips = ({ name, options, value, onChange, multi = false }) => (
    <div className="chips" role={multi ? "group" : "radiogroup"}>
        {options.map((o) => {
            const label = typeof o === "string" ? o : o.v;
            const sub = typeof o === "string" ? null : o.d;
            const checked = multi ? value.includes(label) : value === label;
            return (
                <label key={label} className={`chip ${checked ? "on" : ""}`}>
                    <input
                        type={multi ? "checkbox" : "radio"}
                        name={name}
                        value={label}
                        checked={checked}
                        onChange={() =>
                            onChange(
                                multi
                                    ? checked
                                        ? value.filter((x) => x !== label)
                                        : [...value, label]
                                    : label
                            )
                        }
                    />
                    <span>
                        {label}
                        {sub && <small>{sub}</small>}
                    </span>
                </label>
            );
        })}
    </div>
);

/**
 * "Plan your tattoo" – a 4-step enquiry that ends in WhatsApp: the answers
 * become a ready-made message to the studio, so nothing is stored or emailed.
 */
const BookingForm = () => {
    const { locations } = useSiteContent();
    const [sent, setSent] = useState(false);
    const [step, setStep] = useState(0);
    const [error, setError] = useState("");
    const [f, setF] = useState({
        styles: [],
        placement: "",
        size: "",
        idea: "",
        studio: "Any studio",
        dates: "",
        name: "",
    });
    const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));

    const summary = useMemo(
        () =>
            [
                `Hi Prav Ink Tattoos! I'd like to plan a tattoo.`,
                f.styles.length && `Style: ${f.styles.join(", ")}`,
                f.placement && `Placement: ${f.placement}`,
                f.size && `Size: ${f.size}`,
                f.idea && `Idea: ${f.idea}`,
                f.studio && `Studio: ${f.studio}`,
                f.dates && `When: ${f.dates}`,
                f.name && `Name: ${f.name}`,
            ]
                .filter(Boolean)
                .join("\n"),
        [f]
    );

    const check = () => {
        if (step === 0 && !f.styles.length) return "Pick at least one style – or “Not sure yet”.";
        if (step === 1 && (!f.placement || !f.size)) return "Choose where it goes and roughly how big.";
        if (step === 2 && f.idea.trim().length < 5) return "Tell us a little about your idea.";
        if (step === 3) {
            if (!f.name.trim()) return "Please add your name.";
        }
        return "";
    };
    const next = () => {
        const e = check();
        setError(e);
        if (!e) setStep((s) => Math.min(s + 1, STEPS.length - 1));
    };
    const back = () => {
        setError("");
        setStep((s) => Math.max(s - 1, 0));
    };
    const waLink = bookingUrl(summary);
    const submit = (ev) => {
        ev.preventDefault();
        if (step < STEPS.length - 1) return next();
        const e = check();
        setError(e);
        if (e) return;
        track("Booking request", { studio: f.studio, style: f.styles.join(", ") });
        // Opened from the click itself, so pop-up blockers allow it
        window.open(waLink, "_blank", "noopener");
        setSent(true);
    };

    if (sent) {
        return (
            <div className="thanks">
                <span className="tick">
                    <BsCheck2 />
                </span>
                <p className="eyebrow">Opening WhatsApp</p>
                <h3 className="display">
                    Thank you, <em>{f.name.split(" ")[0] || "friend"}!</em>
                </h3>
                <span className="rule" />
                <p className="lede">
                    Your message is ready in WhatsApp – just tap send. Add any
                    reference photos in the same chat and an artist will reply
                    with ideas and a quote.
                </p>
                <a href={waLink} target="_blank" rel="noreferrer" className="btn">
                    <BsWhatsapp /> WhatsApp didn’t open? Tap here
                </a>
                <button type="button" className="textLink" onClick={() => setSent(false)}>
                    <BsArrowLeft /> Edit my answers
                </button>
            </div>
        );
    }

    return (
        <form className="bookingForm" onSubmit={submit} noValidate>
            <div className="progress" aria-hidden="true">
                {STEPS.map((s, i) => (
                    <span key={s} className={i <= step ? "on" : ""} />
                ))}
            </div>
            <p className="stepCount">
                Step <span className="num">0{step + 1}</span> of 0{STEPS.length} · {STEPS[step]}
            </p>

            {step === 0 && (
                <fieldset>
                    <legend>What style are you thinking of?</legend>
                    <p className="hint">Choose one or more.</p>
                    <Chips name="style" options={STYLE_OPTIONS} value={f.styles} onChange={set("styles")} multi />
                </fieldset>
            )}

            {step === 1 && (
                <>
                    <fieldset>
                        <legend>Where on your body?</legend>
                        <Chips name="placement" options={PLACEMENTS} value={f.placement} onChange={set("placement")} />
                    </fieldset>
                    <fieldset>
                        <legend>Roughly how big?</legend>
                        <Chips name="size" options={SIZES} value={f.size} onChange={set("size")} />
                    </fieldset>
                </>
            )}

            {step === 2 && (
                <>
                    <label className="field">
                        <span>Your idea</span>
                        <textarea
                            rows="4"
                            value={f.idea}
                            onChange={(e) => set("idea")(e.target.value)}
                            placeholder="What would you like? A meaning, a symbol, a quote, a photo you love…"
                        />
                    </label>
                    <fieldset>
                        <legend>Which studio?</legend>
                        <Chips
                            name="studio"
                            options={["Any studio", ...locations.map((l) => l.shortName)]}
                            value={f.studio}
                            onChange={set("studio")}
                        />
                    </fieldset>
                    <label className="field">
                        <span>When are you in Goa? (optional)</span>
                        <input
                            type="text"
                            value={f.dates}
                            onChange={(e) => set("dates")(e.target.value)}
                            placeholder="e.g. 12 – 20 January"
                        />
                    </label>
                </>
            )}

            {step === 3 && (
                <>
                    <label className="field">
                        <span>Your name</span>
                        <input type="text" autoComplete="name" value={f.name} onChange={(e) => set("name")(e.target.value)} />
                    </label>
                    <p className="hint">
                        We’ll open WhatsApp with all your answers filled in. Got
                        reference photos? Add them in the same chat.
                    </p>
                </>
            )}

            {error && (
                <p className="formError" role="alert">
                    {error}
                </p>
            )}

            <div className="formNav">
                {step > 0 ? (
                    <button type="button" className="textLink" onClick={back}>
                        <BsArrowLeft /> Back
                    </button>
                ) : (
                    <span />
                )}
                {step < STEPS.length - 1 ? (
                    <button key="next" type="button" className="btn" onClick={next}>
                        Next <BsArrowRight />
                    </button>
                ) : (
                    <button key="send" type="submit" className="btn">
                        <BsWhatsapp /> Send on WhatsApp
                    </button>
                )}
            </div>

        </form>
    );
};

export default BookingForm;
