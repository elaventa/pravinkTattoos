import { scrollToHash } from "./src/utils/intro";
import { trackContactClicks } from "./src/utils/track";

// Marks the end of the first (server-rendered) page load, so the home page
// knows whether it is hydrating or being opened by an in-site link.
export const onInitialClientRender = () => {
    window.__pravHydrated = true;
};

// Links to a section (/#studios, #contact): scroll there smoothly once the page
// has rendered, instead of Gatsby's default jump (which lands in the wrong
// place because the hero slider is added after the first paint).
export const shouldUpdateScroll = ({ routerProps: { location } }) =>
    !location.hash;

export const onRouteUpdate = ({ location }) => {
    if (location.hash) scrollToHash(location.hash);
    setTimeout(() => sweepImagesSafe(), 300);
};

// (defined below; wrapper so onRouteUpdate can call it)
const sweepImagesSafe = () => {
    if (typeof document !== "undefined") sweepImages();
};

// Safety net for Gatsby images: some photos (carousel copies, the photos that
// swap in "The way we do things", artist strips) finished downloading but were
// left invisible (opacity 0). Reveal any Gatsby image as soon as it has loaded.
const revealImage = (img) => {
    if (!img || !img.complete || !img.naturalWidth) return;
    if (img.style.opacity === "1") return;
    img.style.opacity = "1";
    const wrapper = img.closest("[data-gatsby-image-wrapper]");
    const placeholder = wrapper && wrapper.querySelector("[data-placeholder-image]");
    if (placeholder) placeholder.style.opacity = "0";
};

const sweepImages = () =>
    document.querySelectorAll("img[data-main-image]").forEach(revealImage);

export const onClientEntry = () => {
    // count WhatsApp / call / directions taps (only if analytics is switched on)
    trackContactClicks();

    // every image load anywhere on the page (capture phase, load doesn't bubble)
    document.addEventListener(
        "load",
        (e) => {
            const t = e.target;
            if (t && t.tagName === "IMG" && t.dataset && "mainImage" in t.dataset) {
                // let gatsby-plugin-image run first, then make sure
                setTimeout(() => revealImage(t), 50);
            }
        },
        true
    );
    // carousels clone slides after load; check again whenever the page changes
    let timer;
    new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(sweepImages, 150);
    }).observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener("load", sweepImages);
};
