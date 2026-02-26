"use client";

import { motion } from "framer-motion";
import styles from "./ProductDetails.module.css";

const detailsLeft = [
    {
        label: "Fabric & Material",
        value: "Premium pure Georgette with a soft, breathable pure crepe lining."
    },
    {
        label: "Embroidery Technique",
        value: "Traditional Zardozi and intricate threadwork applied entirely by hand."
    },
    {
        label: "Fit & Silhouette",
        value: "Relaxed, flared Sharara pant paired with a subtly tailored short Kurta."
    },
    {
        label: "Care Instructions",
        value: "Professional dry clean only. Store in provided breathable garment bag."
    }
];

const detailsRight = [
    {
        label: "Styling Suggestions",
        value: "Pair with minimalistic polki studs and muted block heels to keep the focus on the handwork."
    },
    {
        label: "Occasion Guidance",
        value: "Ideal for evening receptions, festive gatherings, and intimate milestone events."
    },
    {
        label: "Model Info",
        value: "Model is 5'9\" and is wearing size S."
    },
    {
        label: "Delivery Timeline",
        value: "Crafted to order in small batches. Please allow 7–14 days for dispatch."
    }
];

export default function ProductDetails() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <h2 className={styles.title}>Garment Details</h2>
                </motion.div>

                <div className={styles.grid}>
                    {/* LEFT: Structural Specs */}
                    <motion.div
                        className={styles.column}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any, delay: 0.1 }}
                    >
                        {detailsLeft.map((item, idx) => (
                            <div key={idx} className={styles.detailRow}>
                                <span className={styles.label}>{item.label}</span>
                                <span className={styles.value}>{item.value}</span>
                            </div>
                        ))}
                    </motion.div>

                    {/* RIGHT: Styling & Wear Info */}
                    <motion.div
                        className={styles.column}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any, delay: 0.2 }}
                    >
                        {detailsRight.map((item, idx) => (
                            <div key={idx} className={styles.detailRow}>
                                <span className={styles.label}>{item.label}</span>
                                <span className={styles.value}>{item.value}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
