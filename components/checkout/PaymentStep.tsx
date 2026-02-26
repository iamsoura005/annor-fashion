"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./PaymentStep.module.css";
import { CheckoutStep } from "./CheckoutProgress";
import { Loader2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface PaymentStepProps {
    onBack: () => void;
    onSuccess: () => void;
}

export default function PaymentStep({ onBack, onSuccess }: PaymentStepProps) {
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [isProcessing, setIsProcessing] = useState(false);

    const { items } = useCart();

    // Defaulting total to 0, though in practice CartSummary computes it
    const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            const payload = {
                email: "guest@example.com", // In a full build, this comes from DeliveryStep context
                total: total,
                items: items.map(i => ({
                    productId: i.id,
                    quantity: i.quantity,
                    price: i.price
                }))
            };

            const res = await fetch("/api/order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                // Calm transition after API response
                setTimeout(() => {
                    onSuccess();
                }, 800);
            } else {
                console.error("Failed to process order", await res.text());
                setIsProcessing(false);
            }
        } catch (error) {
            console.error("Checkout crash", error);
            setIsProcessing(false);
        }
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
                <button type="button" onClick={onBack} className={styles.backBtn}>
                    ← Back to Delivery
                </button>
                <h2 className={styles.title}>Payment</h2>
                <p className={styles.subtitle}>All transactions are encrypted and secure.</p>
            </div>

            <form onSubmit={handlePayment} className={styles.form}>
                <div className={styles.paymentTabs}>
                    <button
                        type="button"
                        className={`${styles.tab} ${paymentMethod === "card" ? styles.activeTab : ""}`}
                        onClick={() => setPaymentMethod("card")}
                    >
                        Credit / Debit
                    </button>
                    <button
                        type="button"
                        className={`${styles.tab} ${paymentMethod === "upi" ? styles.activeTab : ""}`}
                        onClick={() => setPaymentMethod("upi")}
                    >
                        UPI
                    </button>
                    <button
                        type="button"
                        className={`${styles.tab} ${paymentMethod === "netbanking" ? styles.activeTab : ""}`}
                        onClick={() => setPaymentMethod("netbanking")}
                    >
                        Net Banking
                    </button>
                </div>

                <div className={styles.paymentContent}>
                    <AnimatePresence mode="wait">
                        {paymentMethod === "card" && (
                            <motion.div
                                key="card"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className={styles.cardForm}
                            >
                                <div className={styles.inputWrapper}>
                                    <input type="text" id="cardNumber" className={styles.input} placeholder=" " required />
                                    <label htmlFor="cardNumber" className={styles.label}>Card Number</label>
                                </div>
                                <div className={styles.formRow}>
                                    <div className={styles.inputWrapper}>
                                        <input type="text" id="expiry" className={styles.input} placeholder=" " required />
                                        <label htmlFor="expiry" className={styles.label}>Expiry (MM/YY)</label>
                                    </div>
                                    <div className={styles.inputWrapper}>
                                        <input type="text" id="cvv" className={styles.input} placeholder=" " required />
                                        <label htmlFor="cvv" className={styles.label}>CVV</label>
                                    </div>
                                </div>
                                <div className={styles.inputWrapper}>
                                    <input type="text" id="nameOnCard" className={styles.input} placeholder=" " required />
                                    <label htmlFor="nameOnCard" className={styles.label}>Name on Card</label>
                                </div>
                            </motion.div>
                        )}

                        {paymentMethod === "upi" && (
                            <motion.div
                                key="upi"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className={styles.upiForm}
                            >
                                <p className={styles.upiInstructions}>
                                    Enter your Virtual Payment Address (VPA) to receive an authorization request on your UPI app.
                                </p>
                                <div className={styles.inputWrapper}>
                                    <input type="text" id="upiId" className={styles.input} placeholder=" " required />
                                    <label htmlFor="upiId" className={styles.label}>UPI ID (e.g. name@bank)</label>
                                </div>
                            </motion.div>
                        )}

                        {paymentMethod === "netbanking" && (
                            <motion.div
                                key="netbanking"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className={styles.nbForm}
                            >
                                <p className={styles.nbInstructions}>
                                    You will be redirected securely to your bank portal after clicking complete.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className={styles.actions}>
                    <button
                        type="submit"
                        className={`${styles.payBtn} ${isProcessing ? styles.processingBtn : ""}`}
                        disabled={isProcessing}
                    >
                        {isProcessing ? (
                            <>
                                <Loader2 className={styles.spinner} size={18} />
                                Preparing your order...
                            </>
                        ) : (
                            "Complete Purchase"
                        )}
                    </button>
                    {!isProcessing && (
                        <p className={styles.reassuranceText}>You’ll receive confirmation instantly.</p>
                    )}
                </div>
            </form>

            {/* Full screen dim overlay during processing */}
            <AnimatePresence>
                {isProcessing && (
                    <motion.div
                        className={styles.processingOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
}
