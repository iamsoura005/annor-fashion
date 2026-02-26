"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";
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
    const [isDarkImage, setIsDarkImage] = useState(false);

    const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
        const img = event.currentTarget;

        // Use the utility to analyze brightness
        const brightness = getImageBrightness(img);
        setIsDarkImage(brightness < 130);

        // Dominant color for ambient glow
        const { r, g, b } = getDominantColor(img);
        document.documentElement.style.setProperty(
            "--ambient-color",
            `rgba(${r},${g},${b},0.07)`
        );
    };

    const themeClass = isDarkImage ? styles.darkImage : styles.lightImage;

    return (
        <section className={`${styles.heroSection} ${themeClass} smoothLayer`}>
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
                        initial={{ clipPath: "inset(100% 0 0 0)" }}
                        animate={{ clipPath: "inset(0% 0 0 0)" }}
                        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any, delay: 0.2 }}
                    >
                        <motion.div
                            className={`${styles.imageWrapper} smoothLayer`}
                            initial={{ scale: 1 }}
                            animate={{ scale: 1.05 }}
                            transition={{
                                duration: 12,
                                ease: "linear",
                                repeat: Infinity,
                                repeatType: "reverse",
                            }}
                        >
                            <Image
                                src="/hero_campaign.png"
                                alt="ANOOUR Handcrafted Womenswear"
                                className={styles.heroImage}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 60vw"
                                onLoad={handleImageLoad}
                                quality={90}
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
