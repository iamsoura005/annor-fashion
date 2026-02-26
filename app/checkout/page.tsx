"use client";

import { useState } from "react";
import styles from "./page.module.css";
import CheckoutNav from "@/components/checkout/CheckoutNav";
import CheckoutProgress, { CheckoutStep } from "@/components/checkout/CheckoutProgress";
import DeliveryStep from "@/components/checkout/DeliveryStep";
import PaymentStep from "@/components/checkout/PaymentStep";
import CheckoutSummary from "@/components/checkout/CheckoutSummary";
import OrderConfirmation from "@/components/checkout/OrderConfirmation";
import { AnimatePresence, motion } from "framer-motion";

export default function CheckoutPage() {
    const [currentStep, setCurrentStep] = useState<CheckoutStep>("Delivery");

    return (
        <div className={styles.page}>
            {/* Isolated navigation overriding global styles */}
            <CheckoutNav />

            <main className={styles.main}>
                {/* Only show the grid when we are NOT on the confirmation step */}
                {currentStep !== "Confirmation" ? (
                    <div className={styles.grid}>

                        {/* LEFT COLUMN: 65% Form Area */}
                        <div className={styles.leftColumn}>
                            <CheckoutProgress currentStep={currentStep} />

                            <div className={styles.stepContainer}>
                                <AnimatePresence mode="wait">
                                    {currentStep === "Delivery" && (
                                        <DeliveryStep key="delivery" onContinue={(step) => setCurrentStep(step)} />
                                    )}
                                    {currentStep === "Payment" && (
                                        <PaymentStep
                                            key="payment"
                                            onBack={() => setCurrentStep("Delivery")}
                                            onSuccess={() => setCurrentStep("Confirmation")}
                                        />
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: 35% Sticky Summary */}
                        <div className={styles.rightColumn}>
                            <CheckoutSummary />
                        </div>

                    </div>
                ) : (
                    /* FULL WIDTH CONFIRMATION */
                    <div className={styles.confirmationWrapper}>
                        <OrderConfirmation />
                    </div>
                )}
            </main>
        </div>
    );
}
