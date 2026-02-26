"use client";

import { motion } from "framer-motion";
import styles from "./ProblemSolution.module.css";
import { X, Check } from "lucide-react";

export default function ProblemSolution() {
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
                    <h2 className={styles.title}>There’s a More Thoughtful Way to Experience Luxury</h2>
                </motion.div>

                <div className={styles.comparisonGrid}>
                    {/* Old Way */}
                    <motion.div
                        className={styles.cardOld}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any, delay: 0.1 }}
                    >
                        <h3 className={styles.cardTitle}>Old Luxury</h3>
                        <ul className={styles.list}>
                            <li>
                                <X className={styles.iconX} size={18} />
                                Mass-produced fashion lacking soul
                            </li>
                            <li>
                                <X className={styles.iconX} size={18} />
                                Overpriced luxury with unnecessary markups
                            </li>
                            <li>
                                <X className={styles.iconX} size={18} />
                                Trend-driven pieces worn once
                            </li>
                        </ul>
                    </motion.div>

                    {/* ANOOUR Way */}
                    <motion.div
                        className={styles.cardNew}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any, delay: 0.2 }}
                    >
                        <h3 className={styles.cardTitle}>ANOOUR</h3>
                        <ul className={styles.list}>
                            <li>
                                <Check className={styles.iconCheck} size={18} />
                                Handcrafted by skilled artisans
                            </li>
                            <li>
                                <Check className={styles.iconCheck} size={18} />
                                Limited production with fair pricing
                            </li>
                            <li>
                                <Check className={styles.iconCheck} size={18} />
                                Timeless silhouettes designed to last
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
