"use client";

import { motion } from "framer-motion";
import styles from "./RelatedProducts.module.css";
import Image from "next/image";
import Link from "next/link";

const relatedItems = [
    {
        id: "prod-2",
        name: "Ivory Silk Chanderi Kurta Set",
        price: "₹14,500",
        image: "/product-2.jpg",
    },
    {
        id: "prod-3",
        name: "Charcoal Velvet Embroidered Jacket",
        price: "₹22,000",
        image: "/product-3.jpg",
    },
    {
        id: "prod-4",
        name: "Sky Blue Georgette Draped Sari",
        price: "₹16,500",
        image: "/product-4.jpg",
    },
];

export default function RelatedProducts() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <h2 className={styles.title}>You May Also Like</h2>
                </motion.div>

                <div className={styles.grid}>
                    {relatedItems.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            className={styles.productCard}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any, delay: idx * 0.15 }}
                        >
                            <Link href={`/product/${item.id}`} className={styles.imageLink}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className={styles.image}
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                </div>
                            </Link>
                            <div className={styles.productInfo}>
                                <h3 className={styles.productName}>{item.name}</h3>
                                <span className={styles.productPrice}>{item.price}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
