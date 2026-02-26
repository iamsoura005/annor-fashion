"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import styles from "./CartDrawer.module.css";
import { X } from "lucide-react";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

export default function CartDrawer() {
    const { isCartOpen, closeCart, items } = useCart();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className={styles.backdrop}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.35 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        onClick={closeCart}
                    />

                    {/* Drawer */}
                    <motion.div
                        className={styles.drawer}
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] as any }}
                    >
                        <div className={styles.header}>
                            <div className={styles.headerText}>
                                <h2 className={styles.title}>Your Wardrobe</h2>
                                <p className={styles.subtitle}>Thoughtfully selected pieces.</p>
                            </div>
                            <button className={styles.closeBtn} onClick={closeCart} aria-label="Close cart">
                                <X strokeWidth={1} size={24} />
                            </button>
                        </div>

                        <div className={styles.content}>
                            {items.length === 0 ? (
                                <div className={styles.emptyState}>
                                    <p className={styles.emptyTitle}>Your wardrobe awaits.</p>
                                    <p className={styles.emptySubtext}>
                                        Discover handcrafted pieces made slowly, with intention.
                                    </p>
                                    <button className={styles.exploreBtn} onClick={closeCart}>
                                        Explore Collection
                                    </button>
                                </div>
                            ) : (
                                <div className={styles.itemList}>
                                    {items.map((item) => (
                                        <CartItem key={`${item.id}-${item.size}`} item={item} />
                                    ))}
                                </div>
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className={styles.footer}>
                                <div style={{
                                    textAlign: "center",
                                    opacity: 0.6,
                                    fontFamily: "var(--font-editorial)",
                                    fontSize: "0.9rem",
                                    fontStyle: "italic",
                                    marginBottom: "1rem"
                                }}>
                                    Made slowly, with intention.
                                </div>
                                <CartSummary />
                            </div>
                        )}

                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
