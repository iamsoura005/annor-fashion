"use client";

import { motion } from "framer-motion";
import styles from "./SocialProof.module.css";

const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] as any }
    },
};

export default function SocialProof() {
    return (
        <section className={styles.section} id="about">
            <div className={styles.container}>
                {/* Logos / Press */}
                <motion.div
                    className={styles.pressLogos}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {["VOGUE", "ELLE", "HARPER'S BAZAAR", "GQ", "GQ"].map((logo, i) => (
                        <motion.span
                            key={i}
                            className={styles.logoItem}
                            variants={fadeUpVariant}
                        >
                            {logo}
                        </motion.span>
                    ))}
                </motion.div>

                {/* Testimonials */}
                <div className={styles.testimonials}>
                    <motion.div
                        className={styles.testimonialCard}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUpVariant}
                    >
                        <p className={styles.quote}>
                            "The craftsmanship and attention to detail are simply unmatched. Wearing ANOOUR feels like wearing art."
                        </p>
                        <div className={styles.author}>
                            <div className={styles.avatar}>A</div>
                            <div className={styles.authorInfo}>
                                <span className={styles.name}>Ananya S.</span>
                                <span className={styles.city}>Mumbai</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className={styles.testimonialCard}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUpVariant}
                    >
                        <p className={styles.quote}>
                            "Effortless elegance. I appreciate how these pieces transcend seasonal trends while remaining distinctly modern."
                        </p>
                        <div className={styles.author}>
                            <div className={styles.avatar}>M</div>
                            <div className={styles.authorInfo}>
                                <span className={styles.name}>Meera K.</span>
                                <span className={styles.city}>Delhi</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
