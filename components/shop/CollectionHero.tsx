"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import styles from "./CollectionHero.module.css";

const images = [
    "/carousel-1.png",
    "/carousel-2.png",
    "/carousel-3.png"
];

export default function CollectionHero() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 5000); // 5 seconds per slide for slow luxury feel
        return () => clearInterval(timer);
    }, []);

    return (
        <section className={styles.section}>
            <AnimatePresence>
                <motion.div
                    key={currentIndex}
                    className={styles.imageWrapper}
                    initial={{ clipPath: "inset(100% 0 0 0)", opacity: 0.6 }}
                    animate={{ clipPath: "inset(0% 0 0 0)", opacity: 0.6 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <Image
                        src={images[currentIndex]}
                        alt="ANOOUR Latest Arrivals Collection"
                        fill
                        priority
                        className={styles.image}
                        sizes="100vw"
                    />
                </motion.div>
            </AnimatePresence>
            <div className={styles.overlay} />

            <div className={styles.content}>
                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.4, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    Latest Arrivals
                </motion.h1>

                <motion.p
                    className={styles.subtitle}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.6, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    Timeless silhouettes shaped by hand embroidery.
                </motion.p>
            </div>
        </section>
    );
}
