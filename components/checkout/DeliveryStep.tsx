"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./DeliveryStep.module.css";
import { CheckoutStep } from "./CheckoutProgress";

interface DeliveryStepProps {
    onContinue: (step: CheckoutStep) => void;
}

export default function DeliveryStep({ onContinue }: DeliveryStepProps) {
    const [shippingMethod, setShippingMethod] = useState("standard");
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Mock elegant validation strategy
    const validateAndProceed = (e: React.FormEvent) => {
        e.preventDefault();
        // Skipping real validation to mimic calm UX, moving directly to next step
        onContinue("Payment");
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className={styles.container}
        >
            <div className={styles.header}>
                <h2 className={styles.title}>Delivery</h2>
                <p className={styles.subtitle}>Where should we deliver your ANOOUR piece?</p>
            </div>

            <form onSubmit={validateAndProceed} className={styles.form}>
                <div className={styles.fieldGroup}>
                    <div className={styles.inputWrapper}>
                        <input type="email" id="email" className={styles.input} placeholder=" " required />
                        <label htmlFor="email" className={styles.label}>Email Address</label>
                    </div>
                </div>

                <div className={styles.formRow}>
                    <div className={styles.inputWrapper}>
                        <input type="text" id="firstName" className={styles.input} placeholder=" " required />
                        <label htmlFor="firstName" className={styles.label}>First Name</label>
                    </div>
                    <div className={styles.inputWrapper}>
                        <input type="text" id="lastName" className={styles.input} placeholder=" " required />
                        <label htmlFor="lastName" className={styles.label}>Last Name</label>
                    </div>
                </div>

                <div className={styles.fieldGroup}>
                    <div className={styles.inputWrapper}>
                        <input type="text" id="address" className={styles.input} placeholder=" " required />
                        <label htmlFor="address" className={styles.label}>Address</label>
                    </div>
                </div>

                <div className={styles.formRow}>
                    <div className={styles.inputWrapper}>
                        <input type="text" id="city" className={styles.input} placeholder=" " required />
                        <label htmlFor="city" className={styles.label}>City</label>
                    </div>
                    <div className={styles.inputWrapper}>
                        <input type="text" id="postal" className={styles.input} placeholder=" " required />
                        <label htmlFor="postal" className={styles.label}>PIN Code</label>
                    </div>
                </div>

                <div className={styles.fieldGroup}>
                    <div className={styles.inputWrapper}>
                        <input type="tel" id="phone" className={styles.input} placeholder=" " required />
                        <label htmlFor="phone" className={styles.label}>Phone Number</label>
                    </div>
                </div>

                <div className={styles.shippingSection}>
                    <h3 className={styles.sectionTitle}>Shipping Method</h3>
                    <div className={styles.shippingOptions}>
                        <label className={`${styles.shippingCard} ${shippingMethod === "standard" ? styles.selectedCard : ""}`}>
                            <div className={styles.radioGroup}>
                                <input
                                    type="radio"
                                    name="shipping"
                                    value="standard"
                                    checked={shippingMethod === "standard"}
                                    onChange={(e) => setShippingMethod(e.target.value)}
                                    className={styles.radio}
                                />
                                <span className={styles.methodName}>Standard Delivery</span>
                            </div>
                            <span className={styles.methodDesc}>5–7 business days</span>
                        </label>

                        <label className={`${styles.shippingCard} ${shippingMethod === "express" ? styles.selectedCard : ""}`}>
                            <div className={styles.radioGroup}>
                                <input
                                    type="radio"
                                    name="shipping"
                                    value="express"
                                    checked={shippingMethod === "express"}
                                    onChange={(e) => setShippingMethod(e.target.value)}
                                    className={styles.radio}
                                />
                                <span className={styles.methodName}>Express Delivery</span>
                            </div>
                            <span className={styles.methodDesc}>2-3 business days</span>
                        </label>
                    </div>
                </div>

                <button type="submit" className={styles.continueBtn}>
                    Continue to Payment
                </button>
            </form>
        </motion.div>
    );
}
