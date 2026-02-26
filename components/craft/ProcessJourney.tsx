"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./ProcessJourney.module.css";

const PROCESS_STEPS = [
    {
        id: "step-1",
        title: "Design Sketching",
        description: "Before needles thread, the vision is mapped. Master designers translate Calcutta's architectural symmetry into precise wearable lines.",
        image: "/product-4.jpg",
    },
    {
        id: "step-2",
        title: "Fabric Preparation",
        description: "Sourcing pure organza and flowing georgette. Each meter is vetted for drape and strength to hold heavy metallic threads without tearing.",
        image: "/product-5.jpg",
    },
    {
        id: "step-3",
        title: "Hand Embroidery",
        description: "The soul of ANOOUR. Our artisans spend between 40 to 120 hours meticulously weaving Zari and sequences over the stretched fabric frames.",
        image: "/product-1.jpg",
    },
    {
        id: "step-4",
        title: "Final Finishing",
        description: "Edges are secured. Lining fused. The garment is structured not just to lay beautifully on a hanger, but to move effortlessly with the wearer.",
        image: "/product-2.jpg",
    }
];

export default function ProcessJourney() {
    return (
        <section className={styles.journeySection}>
            <div className={styles.introContainer}>
                <motion.p
                    className={styles.introText}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    Calcutta embroidery is not an aesthetic—it is an inheritance.
                    We preserve this generational craftsmanship through a rhythm of patience and precision.
                </motion.p>
            </div>

            <div className={styles.stepsContainer}>
                {PROCESS_STEPS.map((step, index) => {
                    // Alternate sides
                    const isEven = index % 2 === 0;

                    return (
                        <div key={step.id} className={`${styles.stepRow} ${isEven ? styles.rowEven : styles.rowOdd}`}>

                            <motion.div
                                className={styles.imageCol}
                                initial={{ opacity: 0, scale: 0.98, x: isEven ? -40 : 40 }}
                                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] as any }}
                            >
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={step.image}
                                        alt={step.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className={styles.image}
                                    />
                                </div>
                            </motion.div>

                            <motion.div
                                className={styles.textCol}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 1.2, delay: 0.2, ease: [0.19, 1, 0.22, 1] as any }}
                            >
                                <span className={styles.stepNumber}>0{index + 1}</span>
                                <h2 className={styles.stepTitle}>{step.title}</h2>
                                <p className={styles.stepDescription}>{step.description}</p>
                            </motion.div>

                        </div>
                    );
                })}
            </div>
        </section>
    );
}
