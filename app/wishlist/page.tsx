"use client";

import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/shop/ProductCard";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Wishlist.module.css";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
    const { wishlistItems } = useWishlist();

    return (
        <main className={styles.main}>
            <section className={styles.headerSection}>
                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    Your Saved Wardrobe
                </motion.h1>
                <motion.p
                    className={styles.subtitle}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    Thoughtfully selected pieces, saved for later consideration.
                </motion.p>
            </section>

            <section className={styles.gridSection}>
                <AnimatePresence mode="popLayout">
                    {wishlistItems.length > 0 ? (
                        <motion.div
                            className={styles.grid}
                            initial="hidden"
                            animate="visible"
                            variants={{
                                visible: { transition: { staggerChildren: 0.1 } },
                                hidden: {}
                            }}
                        >
                            {wishlistItems.map((product) => (
                                <motion.div
                                    key={product.id}
                                    variants={{
                                        hidden: { opacity: 0, scale: 0.95 },
                                        visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] as any } }
                                    }}
                                    layout
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            className={styles.emptyState}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8 }}
                        >
                            <p className={styles.emptyText}>Your wardrobe is currently empty.</p>
                            <Link href="/shop" className={styles.exploreBtn}>
                                Explore Collection
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>
        </main>
    );
}
