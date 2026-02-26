"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./CraftHero.module.css";

export default function CraftHero() {
    return (
        <section className={styles.heroSection}>
            <motion.div
                className={styles.imageContainer}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2, ease: "linear" }}
            >
                <Image
                    src="/craft-portrait.png" // Generated humanizing artisan portrait
                    alt="A master Indian embroidery artisan in Calcutta"
                    fill
                    priority
                    className={styles.image}
                    sizes="100vw"
                />
                <div className={styles.overlay} />
            </motion.div>

            <div className={styles.typographyContainer}>
                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.8, delay: 0.5, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    Rooted in Craft.
                </motion.h1>
            </div>
        </section>
    );
}
