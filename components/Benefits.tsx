"use client";

import { motion } from "framer-motion";
import styles from "./Benefits.module.css";
import { Sparkles, Minus, Scissors, Layers, Recycle, Heart } from "lucide-react";

const benefits = [
    {
        title: "Handcrafted Precision",
        description: "Each garment is meticulously hand-embroidered by Calcutta artisans.",
        icon: Scissors,
    },
    {
        title: "Quiet Luxury Aesthetic",
        description: "Refined silhouettes that speak through subtle detail.",
        icon: Sparkles,
    },
    {
        title: "Accessible Luxury",
        description: "Premium craftsmanship without inflated pricing.",
        icon: Minus,
    },
    {
        title: "Limited Quantity Pieces",
        description: "Designed to feel exclusive and personal.",
        icon: Layers,
    },
    {
        title: "Seasonless Design",
        description: "Pieces meant to be revisited, not replaced.",
        icon: Recycle,
    },
    {
        title: "Comfort Meets Elegance",
        description: "Luxury that feels effortless to wear.",
        icon: Heart,
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] as any }
    }
};

export default function Benefits() {
    return (
        <section className={styles.section} id="craftsmanship">
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <h2 className={styles.title}>Why You’ll Love ANOOUR</h2>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {benefits.map((benefit, i) => {
                        const Icon = benefit.icon;
                        return (
                            <motion.div key={i} className={styles.benefitCard} variants={itemVariants}>
                                <div className={styles.iconWrapper}>
                                    <Icon size={24} strokeWidth={1.5} />
                                </div>
                                <h4 className={styles.benefitTitle}>{benefit.title}</h4>
                                <p className={styles.benefitDesc}>{benefit.description}</p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
