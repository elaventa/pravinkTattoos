// Small helpers shared by the Navbar and the home page.

export const INTRO_EVENT = "prav:intro";
const FLAG = "pravPlayIntro";

// Navbar logo: ask the home page to play the intro animation
export const requestIntro = (alreadyHome) => {
    if (typeof window === "undefined") return;
    if (alreadyHome) {
        window.dispatchEvent(new Event(INTRO_EVENT));
    } else {
        window[FLAG] = true;
    }
};

// Home page: was the intro requested by a logo click?
export const consumeIntroRequest = () => {
    if (typeof window === "undefined") return false;
    const v = !!window[FLAG];
    window[FLAG] = false;
    return v;
};

// Smoothly scroll to "#section", retrying briefly while the page finishes
// rendering (the hero slider is added in the browser and changes the layout).
export const scrollToHash = (hash) => {
    if (typeof window === "undefined" || !hash) return;
    const id = decodeURIComponent(hash.replace("#", ""));
    let tries = 0;
    const go = () => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: tries ? "smooth" : "auto", block: "start" });
        }
        if (tries++ < 3) setTimeout(go, 250);
    };
    // let the slider mount first
    setTimeout(go, 60);
};
