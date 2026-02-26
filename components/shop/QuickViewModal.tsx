"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import styles from "./QuickViewModal.module.css";
import { ProductType } from "./ProductCard";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";

interface QuickViewModalProps {
    product: ProductType;
    onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
    const { addItem } = useCart();
    const [selectedSize, setSelectedSize] = useState("M");
    const [isAdding, setIsAdding] = useState(false);

    // Lock body scroll when modal mounts
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, []);

    const handleAddToCart = () => {
        setIsAdding(true);
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            size: selectedSize,
            image: product.image1,
        });

        // Close quick view soon after adding to let drawer open logically
        setTimeout(() => {
            setIsAdding(false);
            onClose();
        }, 800);
    };

    return (
        <div className={styles.overlay}>
            <motion.div
                className={styles.backdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            />

            <motion.div
                className={styles.modal}
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] as any }}
            >
                <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
                    <X size={20} strokeWidth={1.5} />
                </button>

                <div className={styles.grid}>
                    {/* Left: Image */}
                    <div className={styles.imageCol}>
                        <Image
                            src={product.image1}
                            alt={product.name}
                            fill
                            className={styles.image}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>

                    {/* Right: Info */}
                    <div className={styles.infoCol}>
                        <h2 className={styles.title}>{product.name}</h2>
                        <p className={styles.price}>₹{product.price.toLocaleString("en-IN")}</p>

                        <p className={styles.craftText}>
                            {product.craftText || "Hand-embroidered in Calcutta using heritage techniques. Produced in limited artisan runs."}
                        </p>

                        <div className={styles.selectorGroup}>
                            <span className={styles.selectorLabel}>Size</span>
                            <div className={styles.sizes}>
                                {["XS", "S", "M", "L", "XL"].map((size) => (
                                    <button
                                        key={size}
                                        className={`${styles.sizePill} ${selectedSize === size ? styles.activePill : ""}`}
                                        onClick={() => setSelectedSize(size)}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            className={styles.addBtn}
                            onClick={handleAddToCart}
                            disabled={isAdding}
                        >
                            {isAdding ? "Added with Care ✓" : "Add to Wardrobe"}
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
