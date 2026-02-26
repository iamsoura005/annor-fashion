"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import styles from "./DetailImmersion.module.css";

export default function DetailImmersion() {
    return (
        <section className={styles.detailSection}>

            {/* 1. MACRO IMMERSION CONTAINER */}
            <div className={styles.macroContainer}>
                <motion.div
                    className={styles.macroImageWrapper}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5 }}
                >
                    <Image
                        src="/craft-macro.png" // Using the generated hyper-real macro shot
                        alt="Macro detail of Calcutta hand embroidery"
                        fill
                        sizes="100vw"
                        className={styles.macroImage}
                    />
                </motion.div>

                <div className={styles.macroCaption}>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 1.2, delay: 0.4 }}
                    >
                        "No two pieces are identical. Each stitch carries patience."
                    </motion.p>
                </div>
            </div>

            {/* 2. PHILOSOPHY & FINAL CTA */}
            <div className={styles.philosophyContainer}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <h2 className={styles.philosophyTitle}>Crafted by Hand.<br />Worn with Meaning.</h2>
                    <p className={styles.philosophyText}>
                        We reject the acceleration of modern fashion. Our garments are intentionally produced in limited artisan runs, celebrating the human condition and the unhurried pursuit of perfection.
                    </p>
                    <Link href="/shop" className={styles.exploreBtn}>
                        Explore the Collection
                    </Link>
                </motion.div>
            </div>

        </section>
    );
}
