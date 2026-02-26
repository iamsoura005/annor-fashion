"use client";

import { motion } from "framer-motion";
import { useCart, CartItem as CartItemType } from "@/context/CartContext";
import styles from "./CartItem.module.css";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";

interface CartItemProps {
    item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
    const { updateQuantity, removeItem } = useCart();

    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] as any }}
            layout
        >
            <div className={styles.imageWrapper}>
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className={styles.image}
                    sizes="120px"
                />
            </div>

            <div className={styles.details}>
                <div className={styles.row}>
                    <h3 className={styles.name}>{item.name}</h3>
                    <button
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.id, item.size)}
                    >
                        Remove
                    </button>
                </div>

                <div className={styles.meta}>
                    <span className={styles.size}>Size: {item.size}</span>
                    <span className={styles.price}>₹{item.price.toLocaleString("en-IN")}</span>
                </div>

                <div className={styles.actions}>
                    <div className={styles.quantityPicker}>
                        <button
                            className={styles.qtyBtn}
                            onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                        >
                            <Minus size={14} strokeWidth={1.5} />
                        </button>
                        <span className={styles.qtyValue}>{item.quantity}</span>
                        <button
                            className={styles.qtyBtn}
                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        >
                            <Plus size={14} strokeWidth={1.5} />
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
