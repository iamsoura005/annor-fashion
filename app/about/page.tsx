"use client";

import { motion } from "framer-motion";
import styles from "./about.module.css";
import Link from "next/link";
import { physics } from "@/utils/motionTokens";

const reveal = {
    hidden: { opacity: 0, y: 36 },
    visible: (i: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.1 + i * physics.staggerChildren,
            duration: physics.revealDuration,
            ease: physics.ease,
        },
    }),
};

const lineReveal = {
    hidden: { scaleX: 0 },
    visible: {
        scaleX: 1,
        transition: { duration: 1.2, ease: physics.easeOutExpo, delay: 0.3 },
    },
};

export default function AboutPage() {
    return (
        <main className={`${styles.page} smoothLayer`}>

            {/* ─── Hero Banner ─────────────────────────────────────── */}
            <section className={styles.heroBanner}>
                <motion.div
                    className={styles.heroInner}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p className={styles.overline} variants={reveal} custom={0}>
                        Est. Calcutta — Contemporary Indian Womenswear
                    </motion.p>
                    <motion.h1 className={styles.heroTitle} variants={reveal} custom={1}>
                        Rooted in<br />Craft. Made<br />for Life.
                    </motion.h1>
                    <motion.div className={styles.heroDivider} variants={lineReveal} />
                </motion.div>
            </section>

            {/* ─── Mission Statement ────────────────────────────────── */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.missionGrid}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                    >
                        <motion.h2 className={styles.missionLabel} variants={reveal} custom={0}>
                            Our Philosophy
                        </motion.h2>
                        <motion.div className={styles.missionBody} variants={reveal} custom={1}>
                            <p>
                                ANOOUR was born from a simple conviction: that clothing should last beyond seasons,
                                and craftsmanship should outlive trends. We create contemporary womenswear rooted
                                in Calcutta's centuries-old embroidery tradition — pieces made slowly, with intention,
                                by artisans who have inherited their skill across generations.
                            </p>
                            <p>
                                We believe luxury is not loudness. It is the weight of a fabric well-chosen,
                                the precision of a hand-stitched border, the silence of a garment that needs
                                no explanation.
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ─── Values row ───────────────────────────────────────── */}
            <section className={styles.valuesSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.valuesGrid}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                    >
                        {values.map((v, i) => (
                            <motion.div key={v.title} className={styles.valueCard} variants={reveal} custom={i}>
                                <span className={styles.valueNumber}>{String(i + 1).padStart(2, "0")}</span>
                                <h3 className={styles.valueTitle}>{v.title}</h3>
                                <p className={styles.valueBody}>{v.body}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ─── Craft origin ─────────────────────────────────────── */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.originGrid}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                    >
                        <motion.div className={styles.originText} variants={reveal} custom={0}>
                            <span className={styles.sectionTag}>The Craft</span>
                            <h2 className={styles.originHeading}>
                                Calcutta Hand Embroidery — A Living Heritage
                            </h2>
                            <p>
                                The artisans we work with come from families who have practised chikankari and
                                kantha embroidery for generations. Each piece requires between 40 and 120 hours
                                of hand work. No two are identical.
                            </p>
                            <p>
                                We produce in small runs — never more than what our artisans can make without
                                compromise. This is not a limitation. It is the point.
                            </p>
                        </motion.div>

                        <motion.div className={styles.originStats} variants={reveal} custom={1}>
                            {stats.map((s) => (
                                <div key={s.label} className={styles.stat}>
                                    <span className={styles.statNumber}>{s.number}</span>
                                    <span className={styles.statLabel}>{s.label}</span>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ─── CTA ──────────────────────────────────────────────── */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.ctaInner}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                    >
                        <motion.h2 className={styles.ctaHeading} variants={reveal} custom={0}>
                            Wear the Craft.
                        </motion.h2>
                        <motion.div className={styles.ctaActions} variants={reveal} custom={1}>
                            <Link href="/shop">
                                <button className={styles.ctaPrimary}>Explore the Collection</button>
                            </Link>
                            <Link href="/craft">
                                <button className={styles.ctaGhost}>See the Craftsmanship</button>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

        </main>
    );
}

const values = [
    {
        title: "Slow Making",
        body: "Every piece is handcrafted over weeks. We never rush the needle, never compromise the thread count.",
    },
    {
        title: "Artisan Equity",
        body: "Our makers are credited, paid fairly, and trained in safe conditions. Craft is only sustainable when the craftsperson thrives.",
    },
    {
        title: "Intentional Buying",
        body: "We make fewer pieces so you buy fewer pieces. A single ANOOUR saree worn for twenty years is the most sustainable garment.",
    },
    {
        title: "Heritage Forward",
        body: "We work within living traditions — Kantha, Chikankari, Zardozi — and design to make them contemporary without erasing their origin.",
    },
];

const stats = [
    { number: "120+", label: "Hand embroidery hours per piece" },
    { number: "40+", label: "Artisan families partnered" },
    { number: "< 50", label: "Units per style, by design" },
    { number: "0", label: "Fast fashion partners. Ever." },
];
