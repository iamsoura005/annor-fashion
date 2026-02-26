"use client";

import { motion } from "framer-motion";
import styles from "./PdpFooterCTA.module.css";
import Link from "next/link";
import Faq from "@/components/Faq";

export default function PdpFooterCTA() {
    return (
        <div className={styles.wrapper}>
            {/* We reuse the global FAQ module to maintain dry code,
          just passing custom props if it was configured that way.
          Since it's statically defined, we just render it inside this structural wrapper. */}
            <div className={styles.faqSection}>
                <div className={styles.faqHeader}>
                    <h2 className={styles.title}>Frequent Questions</h2>
                </div>
                <Faq />
            </div>

            <section className={styles.finalCta}>
                <motion.div
                    className={styles.ctaContent}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <h2 className={styles.headline}>Discover More from ANOOUR</h2>
                    <Link href="#shop">
                        <button className={styles.ctaButton}>
                            View Latest Arrivals
                        </button>
                    </Link>
                </motion.div>
            </section>
        </div>
    );
}
