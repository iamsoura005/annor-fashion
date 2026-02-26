"use client";

import { useCart } from "@/context/CartContext";
import { ShieldCheck, Package } from "lucide-react";
import Image from "next/image";
import styles from "./CheckoutSummary.module.css";

export default function CheckoutSummary() {
    const { items, cartTotal } = useCart();
    const shippingCost = 0; // Complimentary
    const finalTotal = cartTotal + shippingCost;

    return (
        <div className={styles.wrapper}>
            <h2 className={styles.title}>Order Summary</h2>

            <div className={styles.itemList}>
                {items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className={styles.item}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className={styles.image}
                                sizes="80px"
                            />
                            <span className={styles.itemQuantity}>{item.quantity}</span>
                        </div>
                        <div className={styles.itemInfo}>
                            <span className={styles.itemName}>{item.name}</span>
                            <span className={styles.itemSize}>Size: {item.size}</span>
                        </div>
                        <div className={styles.itemPrice}>
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.totals}>
                <div className={styles.row}>
                    <span className={styles.label}>Subtotal</span>
                    <span className={styles.value}>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.label}>Shipping</span>
                    <span className={styles.value}>Complimentary</span>
                </div>
                <div className={styles.divider} />
                <div className={styles.totalRow}>
                    <span className={styles.totalLabel}>Total</span>
                    <span className={styles.totalValue}>₹{finalTotal.toLocaleString("en-IN")}</span>
                </div>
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

            <div style={{
                textAlign: "center",
                opacity: 0.6,
                fontFamily: "var(--font-editorial)",
                fontSize: "0.95rem",
                fontStyle: "italic",
                marginTop: "2.5rem"
            }}>
                Made slowly, with intention.
            </div>
        </div>
    );
}
