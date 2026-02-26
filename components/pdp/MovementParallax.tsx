"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import styles from "./MovementParallax.module.css";
import Image from "next/image";

export default function MovementParallax() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

    return (
        <section className={styles.section} ref={containerRef}>
            <motion.div
                className={styles.imageContainer}
                style={{ y }}
                transition={{ ease: [0.19, 1, 0.22, 1] as any }}
            >
                <Image
                    src="/product-3.jpg"
                    alt="Fabric in movement"
                    fill
                    className={styles.image}
                    sizes="100vw"
                />
                <div className={styles.overlay} />
            </motion.div>

            <div className={styles.content}>
                <motion.h2
                    className={styles.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    Designed to move with you.
                </motion.h2>
            </div>
        </section>
    );
}
