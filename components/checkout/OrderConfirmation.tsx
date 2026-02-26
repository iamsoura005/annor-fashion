"use client";

import { motion } from "framer-motion";
import styles from "./OrderConfirmation.module.css";
import Link from "next/link";
import { Check } from "lucide-react";

export default function OrderConfirmation() {
    // Generate random order ID
    const orderId = `ANR-${Math.floor(100000 + Math.random() * 900000)}`;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] as any }}
            className={styles.container}
        >
            <div className={styles.iconWrapper}>
                <Check strokeWidth={1} size={32} className={styles.icon} />
            </div>

            <h1 className={styles.title}>Your ANOOUR piece is being prepared.</h1>
            <p className={styles.subtitle}>
                Made slowly, with intention. You’ll receive shipping updates shortly.
            </p>

            <div className={styles.orderDetails}>
                <div className={styles.row}>
                    <span className={styles.label}>Order Number</span>
                    <span className={styles.value}>{orderId}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Estimated Delivery</span>
                    <span className={styles.value}>Oct 12 – Oct 14</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Contact</span>
                    <span className={styles.value}>hello@anoour.com</span>
                </div>
            </div>

            <div className={styles.actions}>
                <Link href="/shop">
                    <button className={styles.primaryBtn}>
                        Continue Exploring
                    </button>
                </Link>
                <a href="#instagram" className={styles.secondaryLink}>
                    Follow our journey on Instagram
                </a>
            </div>
        </motion.div>
    );
}
