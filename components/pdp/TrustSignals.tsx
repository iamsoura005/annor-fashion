"use client";

import { ShieldCheck, Package, RotateCcw } from "lucide-react";
import styles from "./TrustSignals.module.css";
import { motion } from "framer-motion";

const signals = [
    {
        icon: ShieldCheck,
        title: "Secure Checkout",
        desc: "100% protected payments"
    },
    {
        icon: Package,
        title: "Pan-India Shipping",
        desc: "Complimentary on luxury orders"
    },
    {
        icon: RotateCcw,
        title: "Carefully Packaged",
        desc: "Arrives in signature presentation"
    }
];

export default function TrustSignals() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {signals.map((signal, idx) => (
                    <motion.div
                        key={idx}
                        className={styles.signalCard}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any, delay: idx * 0.15 }}
                    >
                        <signal.icon className={styles.icon} strokeWidth={1} />
                        <h4 className={styles.title}>{signal.title}</h4>
                        <p className={styles.desc}>{signal.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
