"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import styles from "./CheckoutNav.module.css";
import { motion } from "framer-motion";

export default function CheckoutNav() {
    return (
        <motion.header
            className={styles.header}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any }}
        >
            <div className={styles.container}>
                <Link href="/" className={styles.logoContainer}>
                    <div className={styles.logo}>ANOOUR</div>
                </Link>
                <div className={styles.secureBadge}>
                    <Lock size={14} strokeWidth={1.5} className={styles.icon} />
                    <span>Secure Checkout</span>
                </div>
            </div>
        </motion.header>
    );
}
