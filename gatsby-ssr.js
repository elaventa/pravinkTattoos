import React from "react";

// Optional analytics. Switch on by adding ONE of these environment variables in
// Netlify (Site configuration → Environment variables), then redeploy:
//   GATSBY_PLAUSIBLE_DOMAIN = pravinktattoo.com   (Plausible – privacy-friendly, no cookie banner needed)
//   GATSBY_GA_ID            = G-XXXXXXXXXX         (Google Analytics 4)
const FONTS =
    "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Montserrat:wght@300;400;500;600&family=Mrs+Saint+Delafield&display=swap";

export const onRenderBody = ({ setHeadComponents, setHtmlAttributes }) => {
    setHtmlAttributes({ lang: "en" });
    // Fonts: connect early and load straight from <head> (faster than a CSS @import)
    setHeadComponents([
        <link key="pc-fonts" rel="preconnect" href="https://fonts.googleapis.com" />,
        <link key="pc-gstatic" rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />,
        <link key="fonts" rel="stylesheet" href={FONTS} />,
    ]);
    const plausible = process.env.GATSBY_PLAUSIBLE_DOMAIN;
    const ga = process.env.GATSBY_GA_ID;
    const tags = [];
    if (plausible) {
        tags.push(
            <script key="plausible" defer data-domain={plausible} src="https://plausible.io/js/script.js" />,
            <script
                key="plausible-queue"
                dangerouslySetInnerHTML={{
                    __html: "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}",
                }}
            />
        );
    }
    if (ga) {
        tags.push(
            <script key="ga" async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />,
            <script
                key="ga-init"
                dangerouslySetInnerHTML={{
                    __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`,
                }}
            />
        );
    }
    if (tags.length) setHeadComponents(tags);
};
