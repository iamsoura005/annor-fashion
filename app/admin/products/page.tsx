"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./products.module.css";

interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    isActive: boolean;
    slug: string;
}

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        fetch("/api/admin/products")
            .then(r => r.json())
            .then(d => { setProducts(d); setLoading(false); });
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Archive "${name}"? It will be hidden from the storefront.`)) return;
        await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
        load();
    };

    const handleToggle = async (id: string, isActive: boolean) => {
        await fetch(`/api/admin/products/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ isActive: !isActive }),
        });
        load();
    };

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>Products</h1>
                <Link href="/admin/products/new" className={styles.primaryBtn}>+ Add Product</Link>
            </div>

            {loading ? <p className={styles.loading}>Loading products...</p> : (
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(p => (
                                <tr key={p.id} className={!p.isActive ? styles.inactive : ""}>
                                    <td>
                                        <div className={styles.thumb}>
                                            <Image
                                                src={p.image}
                                                alt={p.name}
                                                fill
                                                sizes="56px"
                                                style={{ objectFit: "cover", borderRadius: "4px" }}
                                            />
                                        </div>
                                    </td>
                                    <td>
                                        <span className={styles.productName}>{p.name}</span>
                                        <span className={styles.slug}>{p.slug}</span>
                                    </td>
                                    <td className={styles.price}>₹{p.price.toLocaleString("en-IN")}</td>
                                    <td><span className={styles.tag}>{p.category}</span></td>
                                    <td>
                                        <button
                                            onClick={() => handleToggle(p.id, p.isActive)}
                                            className={`${styles.statusBtn} ${p.isActive ? styles.active : styles.archived}`}
                                        >
                                            {p.isActive ? "Live" : "Archived"}
                                        </button>
                                    </td>
                                    <td className={styles.actions}>
                                        <Link href={`/admin/products/${p.id}/edit`} className={styles.editBtn}>Edit</Link>
                                        <button onClick={() => handleDelete(p.id, p.name)} className={styles.deleteBtn}>Archive</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
