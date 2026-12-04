import React from "react";
import { useSiteContent } from "../data/useSiteContent";

// Highlights strip under the hero (from the client's sample design)
const icon = {
    width: 30,
    height: 30,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
};

const itemsFor = (years, studios) => [
    {
        label: (
            <>
                <strong>{years} Years</strong> of Experience
            </>
        ),
        svg: (
            <svg {...icon}>
                <circle cx="16" cy="12" r="7.5" />
                <path d="M16 7.8l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" />
                <path d="M11 18.5L8.5 28l4-2 2 3.5L16 20M21 18.5l2.5 9.5-4-2-2 3.5L16 20" />
            </svg>
        ),
    },
    {
        label: "Custom Tattoo Designs",
        svg: (
            <svg {...icon}>
                <path d="M6 26l3.5-1 14-14-2.5-2.5-14 14z" />
                <path d="M19 6.5l2.5-2.5 6.5 6.5-2.5 2.5" />
                <path d="M4 28.5c4-1 6-3.5 9.5-3.5s5 2 9 1.5" />
            </svg>
        ),
    },
    {
        label: "Hygiene & Safety First",
        svg: (
            <svg {...icon}>
                <path d="M16 3.5l10 3.8v7.4c0 6.6-4.3 11.4-10 13.8C10.3 26.1 6 21.3 6 14.7V7.3z" />
                <path d="M11.5 16l3.2 3.2 6-6.4" />
            </svg>
        ),
    },
    {
        label: "International & Local Clients",
        svg: (
            <svg {...icon}>
                <circle cx="16" cy="16" r="12" />
                <path d="M4 16h24M16 4c3.5 3.5 5 7.5 5 12s-1.5 8.5-5 12c-3.5-3.5-5-7.5-5-12s1.5-8.5 5-12z" />
            </svg>
        ),
    },
    {
        label: (
            <>
                <strong>{studios} Studios</strong> in South Goa
            </>
        ),
        svg: (
            <svg {...icon}>
                <path d="M16 29s-9-8.4-9-15a9 9 0 0 1 18 0c0 6.6-9 15-9 15z" />
                <circle cx="16" cy="14" r="3.2" />
            </svg>
        ),
    },
];

const StatsBar = () => {
    const { years, locations } = useSiteContent();
    const items = itemsFor(years, locations.length);
    return (
    <section className="statsBar" aria-label="Why Prav Ink Tattoos">
        <ul className="inner">
            {items.map((it, i) => (
                <li key={i}>
                    {it.svg}
                    <span>{it.label}</span>
                </li>
            ))}
        </ul>
    </section>
    );
};

export default StatsBar;
