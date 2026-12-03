import { scrollToHash } from "./src/utils/intro";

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
};
