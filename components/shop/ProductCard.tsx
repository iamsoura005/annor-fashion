"use client";

import React, { useState, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import styles from "./ProductCard.module.css";
import QuickViewModal from "./QuickViewModal";
import { useWishlist } from "@/context/WishlistContext";

export interface ProductType {
    id: string;
    name: string;
    price: number;
    image1: string;
    image2?: string;
    descriptor?: string;
    craftText?: string;
}

interface ProductCardProps {
    product: ProductType;
}

function ProductCard({ product }: ProductCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
    const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

    // The heart must be clickable without triggering the Link surrounding the image
    const handleWishlistToggle = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevents link navigation
        e.stopPropagation(); // Prevents bubbling
        if (isInWishlist(product.id)) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <>
            <motion.div
                className={styles.card}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                layout
            >
                <Link href={`/product/${product.id}`} className={styles.imageLink}>
                    <div className={styles.imageWrapper}>
                        {/* Primary Image */}
                        <Image
                            src={product.image1}
                            alt={product.name}
                            fill
                            sizes="(max-width: 768px) 50vw, 33vw"
                            className={`${styles.image} ${isHovered && product.image2 ? styles.imageFadeOut : ""}`}
                            style={{ transition: "all 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease-out" }}
                        />
                        {/* Secondary Image Crossfade on Hover */}
                        {product.image2 && (
                            <Image
                                src={product.image2}
                                alt={`${product.name} alternate view`}
                                fill
                                sizes="(max-width: 768px) 50vw, 33vw"
                                className={`${styles.image} ${styles.imageSecondary} ${isHovered ? styles.imageFadeIn : ""}`}
                                style={{ transition: "all 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease-out" }}
                            />
                        )}

                        {/* Wishlist Heart Icon overlay - Absolute top right */}
                        <button
                            className={`${styles.wishlistBtn} ${isInWishlist(product.id) ? styles.wishlistActive : ""}`}
                            onClick={handleWishlistToggle}
                            aria-label="Toggle Wishlist"
                        >
                            <Heart
                                size={20}
                                strokeWidth={1.5}
                                fill={isInWishlist(product.id) ? "var(--text-primary)" : "none"}
                                color={isInWishlist(product.id) ? "var(--text-primary)" : "var(--text-primary)"}
                            />
                        </button>

                        {/* Quick View Trigger entirely invisible until hover */}
                        <AnimatePresence>
                            {isHovered && (
                                <motion.button
                                    className={styles.quickViewBtn}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    transition={{ duration: 0.3 }}
                                    onClick={(e) => {
                                        e.preventDefault(); // Prevent navigating to PDP
                                        setIsQuickViewOpen(true);
                                    }}
                                >
                                    Quick View
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>
                </Link>

                {/* Product Meta */}
                <Link href={`/product/${product.id}`} className={styles.metaLink}>
                    <div className={`${styles.meta} ${isHovered ? styles.metaHovered : ""}`}>
                        <h3 className={styles.productName}>{product.name}</h3>
                        {product.descriptor && (
                            <p className={styles.productDescriptor}>{product.descriptor}</p>
                        )}
                        <span className={styles.price}>₹{product.price.toLocaleString("en-IN")}</span>
                    </div>
                </Link>
            </motion.div>

            {/* Quick View Modal renders securely outside the card DOM flow via context/portal or absolute */}
            <AnimatePresence>
                {isQuickViewOpen && (
                    <QuickViewModal
                        product={product}
                        onClose={() => setIsQuickViewOpen(false)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}

export default memo(ProductCard);
