"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./LookbookHero.module.css";

export default function LookbookHero() {
    return (
        <section className={styles.heroSection}>
            <motion.div
                className={styles.imageContainer}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2, ease: [0.19, 1, 0.22, 1] as any }}
            >
                <Image
                    src="/lookbook_portrait.png" // Using the generated Vogue-style campaign image
                    alt="ANOOUR Campaign Editorial"
                    fill
                    priority
                    className={styles.image}
                    style={{ objectPosition: "center 15%" }}
                    sizes="100vw"
                />
                {/* Adds vignette to focus typography perfectly */}
                <div className={styles.overlay} />
            </motion.div>

            <div className={styles.typographyContainer}>
                <motion.p
                    className={styles.season}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.6, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    CHAPTER I / WINTER 26
                </motion.p>

                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.9, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    The Architecture of Movement
                </motion.h1>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className={styles.scrollIndicator}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2 }}
            >
                <span className={styles.scrollLine} />
            </motion.div>
        </section>
    );
}
