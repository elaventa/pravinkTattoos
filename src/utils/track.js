// Sends an event to whichever analytics tool is switched on (Plausible or
// Google Analytics 4 – see gatsby-ssr.js). Does nothing if neither is set up.
export const track = (event, props = {}) => {
    if (typeof window === "undefined") return;
    try {
        if (typeof window.plausible === "function") window.plausible(event, { props });
        if (typeof window.gtag === "function") window.gtag("event", event.replace(/\s+/g, "_").toLowerCase(), props);
    } catch (e) {
        /* never break the page for analytics */
    }
};

// Which studio a click belongs to: data-studio on the link, or the studio page you're on
const STUDIO_SLUGS = ["palolem", "palolem-agonda", "agonda-beach"];
const studioFor = (el) => {
    const tagged = el.closest("[data-studio]");
    if (tagged) return tagged.getAttribute("data-studio");
    const page = window.location.pathname.split("/").filter(Boolean)[0];
    return STUDIO_SLUGS.includes(page) ? page : "general";
};

/** One click listener for the whole site: WhatsApp, calls, directions, Instagram. */
export const trackContactClicks = () => {
    document.addEventListener(
        "click",
        (e) => {
            const a = e.target.closest && e.target.closest("a[href]");
            if (!a) return;
            const href = a.getAttribute("href") || "";
            const props = { studio: studioFor(a), page: window.location.pathname };
            if (href.includes("wa.me")) track("WhatsApp click", props);
            else if (href.startsWith("tel:")) track("Call click", props);
            else if (/maps\.google|goo\.gl\/maps|google\.com\/maps/.test(href)) track("Directions click", props);
            else if (href.includes("instagram.com")) track("Instagram click", props);
        },
        true
    );
};
