"use client";

import { motion } from "framer-motion";
import styles from "./PricingContext.module.css";
import Link from "next/link";

const categories = [
    {
        title: "Everyday Elegance",
        range: "₹5,000 – ₹8,000",
        desc: "Refined essentials designed to elevate your daily wardrobe with subtle, sophisticated details.",
        highlight: false
    },
    {
        title: "Contemporary Essentials",
        range: "₹8,000 – ₹15,000",
        desc: "Versatile, handcrafted pieces that transition seamlessly from day to evening.",
        highlight: true
    },
    {
        title: "Occasion Wear",
        range: "₹15,000 – ₹25,000",
        desc: "Exceptional heritage pieces featuring intricate Calcutta embroidery and premium fabrics.",
        highlight: false
    }
];

export default function PricingContext() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <h2 className={styles.title}>Luxury Made More Accessible</h2>
                    <p className={styles.subtitle}>Premium craftsmanship, structured thoughtfully.</p>
                </motion.div>

                <div className={styles.pricingGrid}>
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            className={`${styles.card} ${cat.highlight ? styles.highlightCard : ""}`}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any, delay: idx * 0.15 }}
                        >
                            <div className={styles.cardHeader}>
                                <h3 className={styles.catTitle}>{cat.title}</h3>
                                <div className={styles.catRange}>{cat.range}</div>
                            </div>
                            <p className={styles.catDesc}>{cat.desc}</p>

                            <Link href="#shop" className={styles.btnWrapper}>
                                <button className={`${styles.btn} ${cat.highlight ? styles.btnPrimary : styles.btnGhost}`}>
                                    Discover
                                </button>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
