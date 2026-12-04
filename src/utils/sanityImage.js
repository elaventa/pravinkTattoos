// Turns an image the client uploaded in Sanity Studio (as fetched in
// gatsby-node.js) into data for <GatsbyImage>, served resized from Sanity's
// image CDN with a blurred placeholder, honouring the crop & hotspot.
import { getGatsbyImageData } from "gatsby-source-sanity";
import { getImage } from "gatsby-plugin-image";

const SANITY = { projectId: "wqxh6wum", dataset: "production" };

export const isSanityImage = (img) => !!(img && typeof img === "object" && img.asset && img.asset._id);

export const sanityImage = (img, opts = {}) => {
    if (!isSanityImage(img)) return null;
    return getGatsbyImageData(
        { ...img, metadata: img.asset.metadata },
        { placeholder: "blurred", width: 900, ...opts },
        SANITY
    );
};

// CSS object-position from the hotspot the client set in the Studio
export const hotspotPosition = (img, fallback = "50% 50%") =>
    img && img.hotspot
        ? `${Math.round(img.hotspot.x * 100)}% ${Math.round(img.hotspot.y * 100)}%`
        : fallback;

// A plain URL (for CSS backgrounds, <video poster>, social cards)
export const sanityImageUrl = (img, width = 1200) =>
    isSanityImage(img) ? `${img.asset.url}?w=${width}&fit=max&auto=format` : null;

/**
 * One helper for photos that can come from either place:
 *  - a file name in src/images/<folder> (the built-in defaults), looked up in
 *    `localByName` (File nodes keyed by file name), or
 *  - an image uploaded in Sanity Studio.
 * Returns { image, alt, position } or null.
 */
export const resolvePhoto = (item, localByName = {}, opts = {}) => {
    if (!item) return null;
    if (typeof item === "string") {
        const node = localByName[item];
        if (!node) return null;
        return {
            image: getImage(node.childImageSharp),
            alt: item.replace(/\.\w+$/, "").replace(/-/g, " "),
            position: opts.position,
            key: item,
        };
    }
    if (isSanityImage(item)) {
        const { position, ...imageOpts } = opts;
        return {
            image: sanityImage(item, imageOpts),
            alt: item.alt || "",
            position: hotspotPosition(item, position),
            key: item.asset._id + (item._key || ""),
        };
    }
    return null;
};
