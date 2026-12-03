import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { StaticImage } from "gatsby-plugin-image";

// Prav Ink logo mark (from images/logoBlack.svg), drawn with a moving "needle line"
const MARK =
    "M194,236.93l4.29-179.1h0c44-18.7,71.88-51.94,71.88-51.94s-54.37,47.2-130,46.81C61.32,52.3,5.41.27,5.41.27S32.39,34.45,75.75,55L72.47,238.41C28.06,258.83.29,293.89.29,293.89s56-51.94,134.8-52.24c75.67-.28,130,47,130,47S237.51,255.75,194,236.93Zm-59.75-12.81a143.94,143.94,0,0,0-46.8,8.25L91,61.4a144.39,144.39,0,0,0,48.26,8.83,143,143,0,0,0,43.33-6.63l-3.88,167.58A143.38,143.38,0,0,0,134.26,224.12Z";

const ease = [0.22, 1, 0.36, 1];
const DURATION_MS = 2700; // time on screen before the curtain lifts

const Letters = ({ text, delay }) => (
    <span className="introWord" aria-hidden="true">
        {text.split("").map((c, i) => (
            <span className="introClip" key={i}>
                <motion.span
                    className="introLetter"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ delay: delay + i * 0.045, duration: 0.7, ease }}
                >
                    {c === " " ? " " : c}
                </motion.span>
            </span>
        ))}
    </span>
);

/**
 * Opening animation: the logo is "tattooed" line by line, filled with ink,
 * the name rises letter by letter, then the dark curtain lifts to reveal
 * the page. Click / tap anywhere to skip.
 */
const Intro = ({ onDone }) => {
    useEffect(() => {
        const t = setTimeout(onDone, DURATION_MS);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            clearTimeout(t);
            document.body.style.overflow = prev;
        };
    }, [onDone]);

    return (
        <motion.div
            className="introScreen"
            role="presentation"
            onClick={onDone}
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        >
            <motion.div
                className="introDecor"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2.4, ease: "easeOut" }}
            >
                <StaticImage
                    src="../../images/decor/mountains.png"
                    alt=""
                    placeholder="none"
                    loading="eager"
                />
            </motion.div>

            <motion.div
                className="introInner"
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.5, ease }}
            >
                <svg
                    className="introMark"
                    viewBox="-4 -4 278.46 302.16"
                    aria-hidden="true"
                >
                    <motion.path
                        d={MARK}
                        stroke="#1b1b1b"
                        strokeWidth="2"
                        fill="#1b1b1b"
                        initial={{ pathLength: 0, fillOpacity: 0 }}
                        animate={{ pathLength: 1, fillOpacity: 1 }}
                        transition={{
                            pathLength: { duration: 1.3, ease: "easeInOut" },
                            fillOpacity: { delay: 1.05, duration: 0.55 },
                        }}
                    />
                </svg>

                <div className="introName">
                    <Letters text="PRAV INK" delay={0.85} />
                    <Letters text="TATTOOS" delay={1.05} />
                </div>

                <motion.span
                    className="introRule"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.5, duration: 0.8, ease }}
                />
                <motion.p
                    className="introTag"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.75, duration: 0.7, ease }}
                >
                    Palolem · Agonda · South Goa
                </motion.p>
            </motion.div>

            <span className="srOnly">Prav Ink Tattoos</span>
        </motion.div>
    );
};

export default Intro;
