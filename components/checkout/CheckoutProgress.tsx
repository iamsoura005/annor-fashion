"use client";

import styles from "./CheckoutProgress.module.css";
import { motion } from "framer-motion";

export type CheckoutStep = "Delivery" | "Payment" | "Confirmation";

interface CheckoutProgressProps {
    currentStep: CheckoutStep;
}

const steps: CheckoutStep[] = ["Delivery", "Payment", "Confirmation"];

export default function CheckoutProgress({ currentStep }: CheckoutProgressProps) {
    return (
        <div className={styles.container}>
            {steps.map((step, idx) => {
                const isActive = step === currentStep;
                const isPast = steps.indexOf(currentStep) > idx;

                return (
                    <div key={step} className={styles.stepWrapper}>
                        <span
                            className={`${styles.stepText} ${isActive ? styles.active : ""} ${isPast ? styles.past : ""}`}
                        >
                            {idx + 1}. {step}
                        </span>
                        {isActive && (
                            <motion.div
                                className={styles.indicator}
                                layoutId="active-indicator"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        {idx < steps.length - 1 && (
                            <div className={styles.connector} />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
