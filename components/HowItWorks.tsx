"use client";

import { motion } from "framer-motion";
import styles from "./HowItWorks.module.css";

const steps = [
    {
        number: "01",
        title: "Crafted by Artisans",
        description: "Traditional embroidery techniques executed by skilled hands."
    },
    {
        number: "02",
        title: "Designed with Restraint",
        description: "Modern silhouettes refined through thoughtful design."
    },
    {
        number: "03",
        title: "Worn Beyond Seasons",
        description: "Timeless garments that remain relevant year after year."
    }
];

export default function HowItWorks() {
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
                    <h2 className={styles.title}>How ANOOUR Comes to Life</h2>
                </motion.div>

                <div className={styles.stepsGrid}>
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className={styles.stepCard}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any, delay: index * 0.15 }}
                        >
                            <div className={styles.stepNumber}>{step.number}</div>
                            <h3 className={styles.stepTitle}>{step.title}</h3>
                            <p className={styles.stepDesc}>{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
