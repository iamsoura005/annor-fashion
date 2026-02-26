"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import ProductCard, { ProductType } from "./ProductCard";
import styles from "./ProductGrid.module.css";
import { useState, useRef, useEffect } from "react";

export default function ProductGrid() {
    const [inventory, setInventory] = useState<ProductType[]>([]);
    const [isLoadingInitial, setIsLoadingInitial] = useState(true);
    const [displayedItems, setDisplayedItems] = useState(6);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await fetch("/api/products");
                const data = await res.json();
                const mapped = data.map((p: any) => ({
                    ...p,
                    image1: p.image || p.image1 || "/product-1.jpg",
                    image2: p.image2 || undefined,
                }));
                setInventory(mapped);
            } catch (err) {
                console.error("Failed to fetch products", err);
            } finally {
                setIsLoadingInitial(false);
            }
        }
        fetchProducts();
    }, []);

    // Parallax logic requested by audit
    const gridRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: gridRef,
        offset: ["start end", "end start"]
    });

    // Very subtle -5px to +5px translation for luxury motion
    const yParallax = useTransform(scrollYProgress, [0, 1], [-15, 15]);

    // Parent stagger container variant
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.08, // 80ms exact stagger duration requested
            }
        }
    };

    const itemVariants = {
        hidden: {
            clipPath: "inset(100% 0 0 0)",
            y: 40
        },
        visible: {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            transition: { duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }
        }
    };

    const handleLoadMore = () => {
        setIsLoadingMore(true);
        setTimeout(() => {
            setDisplayedItems(prev => prev + 3);
            setIsLoadingMore(false);
        }, 800);
    };

    const visibleProducts = inventory.slice(0, Math.min(displayedItems, inventory.length));

    // For demo purposes, if they click load more but we don't have enough DB entries, cycle them
    const extendedProducts = [...visibleProducts];
    if (displayedItems > inventory.length && inventory.length > 0) {
        extendedProducts.push(...inventory.slice(0, displayedItems - inventory.length));
    }

    return (
        <div className={styles.wrapper} ref={gridRef}>
            {isLoadingInitial ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
                    <p style={{ fontFamily: 'var(--font-editorial)', fontStyle: 'italic', opacity: 0.5 }}>Curating pieces...</p>
                </div>
            ) : (
                <>
                    <motion.div
                        className={styles.grid}
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        {extendedProducts.map((product, idx) => {
                            // Apply subtle parallax only to center column items or alternating
                            // For a 3 column grid, shifting the middle column creates great depth
                            const isMiddleColumn = idx % 3 === 1;
                            return (
                                <motion.div
                                    key={`${product.id}-${idx}`}
                                    variants={itemVariants}
                                    style={isMiddleColumn ? { y: yParallax } : {}}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            )
                        })}
                    </motion.div>

                    {/* Collection Story Insert placed dynamically if we have many products */}
                    {displayedItems >= 6 && (
                        <motion.div
                            className={styles.storyInsert}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                        >
                            <div className={styles.storyContent}>
                                <h2 className={styles.storyTitle}>Craft Meets Modern Form</h2>
                                <p className={styles.storyText}>
                                    Rooted in the precise rhythms of Calcutta embroidery heritage, each silhouette undergoes days of patient articulation before reaching its final form. A quiet rebellion against fast fashion.
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {/* Load More Button replacing pagination */}
                    {displayedItems < 15 && (
                        <div className={styles.loadMoreWrapper}>
                            <button
                                className={styles.loadMoreBtn}
                                onClick={handleLoadMore}
                                disabled={isLoadingMore}
                            >
                                {isLoadingMore ? "Curating..." : "Explore More Pieces"}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
