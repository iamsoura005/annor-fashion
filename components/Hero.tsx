"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";
import Link from "next/link";
import { getImageBrightness } from "@/utils/getImageBrightness";
import { getDominantColor } from "@/utils/getDominantColor";
import { physics, humanDelay } from "@/utils/motionTokens";

// Physics rule #7: stagger cascade — title → body → CTA (80ms gaps)
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: physics.staggerChildren,
            delayChildren: physics.delayChildren,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: humanDelay(0.4 + i * 0.08), // rule #10: micro-randomness
            duration: physics.revealDuration,
            ease: physics.ease,
        },
    }),
};


export default function Hero() {
    const imgRef = useRef<HTMLImageElement>(null);
    // Default to "dark" (light text) until analyzed — avoids flash of wrong color
    const [isDarkImage, setIsDarkImage] = useState(false);

    useEffect(() => {
        const img = imgRef.current;
        if (!img) return;

        const analyze = () => {
            // ── Brightness → text contrast class
            const brightness = getImageBrightness(img);
            setIsDarkImage(brightness < 130);

            // ── Dominant color → ambient background glow
            // Opacity set very low (0.07) — mood, never noticeable
            const { r, g, b } = getDominantColor(img);
            document.documentElement.style.setProperty(
                "--ambient-color",
                `rgba(${r},${g},${b},0.07)`
            );
        };

        if (img.complete && img.naturalWidth > 0) {
            analyze();
        } else {
            img.addEventListener("load", analyze);
        }

        return () => img.removeEventListener("load", analyze);
    }, []);

    const themeClass = isDarkImage ? styles.darkImage : styles.lightImage;

    return (
        <section className={`${styles.heroSection} ${themeClass}`}>
            <div className={styles.container}>
                {/* Left Text Column — stagger cascade: headline → sub → CTA */}
                <motion.div
                    className={styles.textContent}
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                >
                    <motion.h1
                        className={styles.headline}
                        custom={0}
                        variants={itemVariants}
                    >
                        Timeless Craftsmanship.<br />
                        Modern Indian Luxury.
                    </motion.h1>

                    <motion.p
                        className={styles.subheading}
                        custom={1}
                        variants={itemVariants}
                    >
                        Contemporary womenswear shaped by Calcutta hand embroidery — meticulously handcrafted pieces designed to be worn with ease and valued beyond seasons.
                    </motion.p>

                    <motion.div
                        className={styles.ctaGroup}
                        custom={2}
                        variants={itemVariants}
                    >
                        <Link href="/shop" scroll={true}>
                            <button className={`${styles.btn} ${styles.btnPrimary}`}>
                                Shop New Arrivals
                            </button>
                        </Link>
                        <Link href="/craft" scroll={true}>
                            <button className={`${styles.btn} ${styles.btnGhost}`}>
                                Discover the Craft
                            </button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Right Image Column */}
                <div className={styles.imageColumn}>
                    <motion.div
                        className={styles.imageReveal}
                        initial={{ height: "0%" }}
                        animate={{ height: "100%" }}
                        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any, delay: 0.2 }}
                    >
                        <motion.div
                            className={styles.imageWrapper}
                            initial={{ scale: 1 }}
                            animate={{ scale: 1.05 }}
                            transition={{
                                duration: 12,
                                ease: "linear",
                                repeat: Infinity,
                                repeatType: "reverse",
                            }}
                        >
                            <img
                                ref={imgRef}
                                src="/hero_campaign.png"
                                alt="ANOOUR Handcrafted Womenswear"
                                className={styles.heroImage}
                                // crossOrigin needed for canvas pixel access on same-origin images
                                crossOrigin="anonymous"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
