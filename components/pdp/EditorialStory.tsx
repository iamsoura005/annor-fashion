"use client";

import { motion } from "framer-motion";
import styles from "./EditorialStory.module.css";
import Image from "next/image";

export default function EditorialStory() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.imageColumn}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <div className={styles.imageWrapper}>
                        <Image
                            src="/product-2.jpg"
                            alt="Hand-embroidered close-up detail"
                            fill
                            className={styles.detailImage}
                            sizes="(max-width: 768px) 100vw, 65vw"
                        />
                    </div>
                </motion.div>

                <motion.div
                    className={styles.textColumn}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any, delay: 0.2 }}
                >
                    <h2 className={styles.title}>Crafted with Intention</h2>

                    <div className={styles.storyContent}>
                        <p>
                            Rooted in the rich artisan heritage of Calcutta, this piece represents over 40 hours of meticulous hand-embroidery.
                            Our master craftspeople apply generations of technique to create subtle textures that machine production simply cannot replicate.
                        </p>
                        <p>
                            We believe in slow production. By crafting in highly limited runs rather than mass-manufacturing,
                            we ensure that every stitch is placed with focus and every garment carries its own slight, beautiful variations.
                        </p>
                        <p>
                            The silhouette is designed with restraint, allowing the fabric and the embroidery to speak.
                            It is a garment not just for a season, but to be returned to, worn with ease, and valued for years.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
