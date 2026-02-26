"use client";

import { motion } from "framer-motion";
import styles from "./FinalCta.module.css";
import Link from "next/link";

export default function FinalCta() {
    return (
        <section className={styles.section}>
            <motion.div
                className={styles.container}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] as any }}
            >
                <div className={styles.content}>
                    <h2 className={styles.headline}>Experience Craft, Designed for Today.</h2>
                    <p className={styles.subheading}>
                        Discover handcrafted pieces created with intention, made slowly in limited batches to be worn beyond trends.
                    </p>
                    <Link href="#shop">
                        <button className={styles.ctaButton}>
                            Add to Wardrobe
                        </button>
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}
