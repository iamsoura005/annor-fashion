"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./ProductHero.module.css";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import SizeGuideModal from "./SizeGuideModal";

const images = [
    "/product-1.jpg",
    "/product-2.jpg",
    "/product-3.jpg",
    "/product-4.jpg",
    "/product-5.jpg",
    "/product-6.jpg",
];

const sizes = ["XS", "S", "M", "L", "XL"];

export default function ProductHero({ slug }: { slug?: string }) {
    const [product, setProduct] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(!!slug);
    const [activeImage, setActiveImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState("M");
    const [quantity, setQuantity] = useState(1);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

    // Integration for Cart Drawer
    const { addItem } = useCart();
    const [isAdding, setIsAdding] = useState(false);

    useEffect(() => {
        async function loadProduct() {
            if (!slug) {
                setIsLoading(false);
                return;
            }
            try {
                const res = await fetch(`/api/products/${slug}`);
                if (res.ok) {
                    const data = await res.json();
                    setProduct(data);
                }
            } catch (error) {
                console.error("Failed to load product", error);
            } finally {
                setIsLoading(false);
            }
        }
        loadProduct();
    }, [slug]);

    const handleAddToCart = () => {
        setIsAdding(true);
        addItem({
            id: product ? product.id : "prod-1",
            name: product ? product.name : "Burgundy Georgette Sharara Suit",
            price: product ? product.price : 18500,
            size: selectedSize,
            image: product ? product.image : images[0]
        });

        // Reset added state visually after the drawer auto-opens (handled by context)
        setTimeout(() => {
            setIsAdding(false);
        }, 1500);
    };

    if (isLoading) {
        return (
            <section className={styles.section} style={{ minHeight: "80vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
                <p style={{ fontFamily: "var(--font-editorial)", fontStyle: "italic", opacity: 0.5 }}>Loading piece...</p>
            </section>
        );
    }

    // Use DB values if available
    const displayImages = product?.image ? [product.image, ...images.slice(1)] : images;

    return (
        <>
            <section className={styles.section}>
                <div className={styles.container}>
                    {/* LEFT: 60-65% width image layout */}
                    <div className={styles.imageColumn}>
                        <div className={styles.thumbnailGallery}>
                            {images.map((src, idx) => (
                                <button
                                    key={idx}
                                    className={`${styles.thumbnailWrapper} ${activeImage === idx ? styles.activeThumb : ""}`}
                                    onMouseEnter={() => setActiveImage(idx)}
                                >
                                    <Image
                                        src={src}
                                        alt={`Product thumbnail ${idx + 1}`}
                                        fill
                                        className={styles.thumbnailImg}
                                        sizes="80px"
                                    />
                                </button>
                            ))}
                        </div>

                        <div
                            className={styles.mainImageWrapper}
                            onClick={() => setIsLightboxOpen(true)}
                        >
                            <Image
                                src={displayImages[activeImage]}
                                alt="Main Product View"
                                fill
                                className={styles.mainImage}
                                priority
                                sizes="(max-width: 1024px) 100vw, 65vw"
                            />
                        </div>
                    </div>

                    {/* RIGHT: 35-40% width info layout */}
                    <div className={styles.infoColumn}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                            className={styles.productMeta}
                        >
                            <h1 className={styles.productName}>{product ? product.name : "Burgundy Georgette Sharara Suit"}</h1>
                            <p className={styles.descriptor}>{product ? product.description : "Handcrafted flowing silhouette for modern occasions"}</p>

                            <div className={styles.craftSnippet}>
                                Hand-embroidered in Calcutta using heritage techniques.<br />
                                Produced in limited artisan runs.
                            </div>

                            <div className={styles.priceContainer}>
                                <span className={styles.price}>₹{product ? (product.price).toLocaleString("en-IN") : "18,500"}</span>
                                <span className={styles.taxNote}>Includes taxes & duties</span>
                            </div>

                            <div className={styles.selectorGroup}>
                                <div className={styles.selectorHeader}>
                                    <span className={styles.selectorLabel}>Size</span>
                                    <button
                                        className={styles.guideLink}
                                        onClick={() => setIsSizeGuideOpen(true)}
                                    >
                                        Size Guide
                                    </button>
                                </div>
                                <div className={styles.sizes}>
                                    {sizes.map((size) => (
                                        <button
                                            key={size}
                                            className={`${styles.sizePill} ${selectedSize === size ? styles.selectedPill : ""}`}
                                            onClick={() => setSelectedSize(size)}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.actionGroup}>
                                <button
                                    className={`${styles.btn} ${styles.btnPrimary}`}
                                    onClick={handleAddToCart}
                                    disabled={isAdding}
                                >
                                    {isAdding ? "Added with Care ✓" : "Add to Wardrobe"}
                                </button>
                                <button className={`${styles.btn} ${styles.btnGhost}`}>
                                    Enquire
                                </button>
                            </div>

                            <div style={{
                                marginTop: "2rem",
                                opacity: 0.6,
                                fontFamily: "var(--font-editorial)",
                                fontSize: "0.95rem",
                                fontStyle: "italic",
                                paddingTop: "1.5rem",
                                borderTop: "1px solid var(--border-subtle)"
                            }}>
                                Made slowly, with intention.
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <AnimatePresence>
                {isLightboxOpen && (
                    <motion.div
                        className={styles.lightbox}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsLightboxOpen(false)}
                    >
                        <button className={styles.closeLightbox}>Close</button>
                        <Image
                            src={displayImages[activeImage]}
                            alt="Expanded Product View"
                            fill
                            className={styles.lightboxImage}
                            quality={100}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Size Guide Modal Integration */}
            <AnimatePresence>
                {isSizeGuideOpen && (
                    <SizeGuideModal onClose={() => setIsSizeGuideOpen(false)} />
                )}
            </AnimatePresence>
        </>
    );
}
