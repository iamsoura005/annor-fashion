"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import styles from "./ImageStorySequence.module.css";

export default function ImageStorySequence() {
    return (
        <section className={styles.storySection}>

            {/* 1. EDITORIAL NARRATIVE INTRO */}
            <div className={styles.introContainer}>
                <motion.p
                    className={styles.introText}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    An exploration of restraint and fluidity. Where the measured
                    discipline of Calcutta hand embroidery meets the breathing form
                    of modern femininity. These are not garments; they are quiet architectures.
                </motion.p>
            </div>

            {/* 2. SEQUENCE A: Full Width Cinematic */}
            <div className={styles.sequenceA}>
                <motion.div
                    className={styles.fullImageWrapper}
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <Image
                        src="/product-2.jpg"
                        alt="Sequence A Campaign"
                        fill
                        sizes="100vw"
                        className={styles.image}
                    />
                    <Link href="/product/prod-1" className={styles.viewPieceLink}>
                        <span>View Piece</span>
                    </Link>
                </motion.div>
            </div>

            {/* 3. SEQUENCE B: Asymmetrical Layout */}
            <div className={styles.sequenceB}>
                <motion.div
                    className={styles.asymLeft}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <Image
                        src="/product-1.jpg"
                        alt="Left Asymmetrical Piece"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={styles.image}
                    />
                    <Link href="/product/prod-2" className={styles.viewPieceLink}>
                        <span>View Piece</span>
                    </Link>
                </motion.div>

                <motion.div
                    className={styles.asymRight}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.4, delay: 0.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <Image
                        src="/product-6.jpg"
                        alt="Right Asymmetrical Piece"
                        fill
                        sizes="(max-width: 768px) 100vw, 35vw"
                        className={styles.image}
                    />
                    <Link href="/product/prod-4" className={styles.viewPieceLink}>
                        <span>View Piece</span>
                    </Link>
                </motion.div>
            </div>

            {/* 4. EDITORIAL QUOTE INSERT */}
            <div className={styles.quoteContainer}>
                <motion.h2
                    className={styles.quote}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    "Crafted slowly. Designed to endure."
                </motion.h2>
            </div>

            {/* 5. MINIMAL CTA */}
            <div className={styles.ctaContainer}>
                <motion.h3
                    className={styles.ctaTitle}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                >
                    Discover the Collection
                </motion.h3>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: 0.3 }}
                >
                    <Link href="/shop" className={styles.ctaBtn}>
                        Explore Pieces
                    </Link>
                </motion.div>
            </div>

        </section>
    );
}
