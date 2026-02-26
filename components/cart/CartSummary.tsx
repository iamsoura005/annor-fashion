"use client";

import { useCart } from "@/context/CartContext";
import styles from "./CartSummary.module.css";
import { ShieldCheck, Package } from "lucide-react";
import Link from "next/link";

export default function CartSummary() {
    const { cartTotal, closeCart } = useCart();

    return (
        <div className={styles.summaryContainer}>
            <div className={styles.calculations}>
                <div className={styles.row}>
                    <span className={styles.label}>Subtotal</span>
                    <span className={styles.value}>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <p className={styles.shippingNote}>
                    Shipping calculated at checkout.
                </p>
            </div>

            <div className={styles.trustStrip}>
                <div className={styles.trustItem}>
                    <ShieldCheck size={16} strokeWidth={1} />
                    <span>Secure Payments</span>
                </div>
                <div className={styles.trustItem}>
                    <Package size={16} strokeWidth={1} />
                    <span>Carefully Packaged</span>
                </div>
            </div>

            <div className={styles.actions}>
                <Link href="/checkout" onClick={closeCart} style={{ width: '100%' }}>
                    <button className={styles.checkoutBtn}>
                        Proceed to Checkout
                    </button>
                </Link>
                <button className={styles.continueLink} onClick={closeCart}>
                    Continue Exploring
                </button>
            </div>
        </div>
    );
}
