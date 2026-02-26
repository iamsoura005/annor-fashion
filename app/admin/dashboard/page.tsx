"use client";

import { useEffect, useState } from "react";
import styles from "./dashboard.module.css";
import Link from "next/link";

interface Stats {
    totalProducts: number;
    totalOrders: number;
    pendingOrders: number;
    revenue: number;
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<Stats | null>(null);

    useEffect(() => {
        fetch("/api/admin/stats")
            .then(r => r.json())
            .then(setStats);
    }, []);

    const cards = stats ? [
        { label: "Total Products", value: stats.totalProducts, icon: "◈", link: "/admin/products" },
        { label: "Total Orders", value: stats.totalOrders, icon: "◎", link: "/admin/orders" },
        { label: "Pending Orders", value: stats.pendingOrders, icon: "⏳", link: "/admin/orders" },
        { label: "Total Revenue", value: `₹${stats.revenue.toLocaleString("en-IN")}`, icon: "₹", link: "/admin/orders" },
    ] : [];

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>Dashboard</h1>
                <Link href="/admin/products/new" className={styles.primaryBtn}>
                    + Add Product
                </Link>
            </div>

            <div className={styles.stats}>
                {!stats ? (
                    <p className={styles.loading}>Loading stats...</p>
                ) : cards.map((card) => (
                    <Link key={card.label} href={card.link} className={styles.card}>
                        <div className={styles.cardIcon}>{card.icon}</div>
                        <div className={styles.cardValue}>{card.value}</div>
                        <div className={styles.cardLabel}>{card.label}</div>
                    </Link>
                ))}
            </div>

            <div className={styles.quickLinks}>
                <h2 className={styles.sectionTitle}>Quick Actions</h2>
                <div className={styles.actions}>
                    <Link href="/admin/products/new" className={styles.actionBtn}>Add New Product</Link>
                    <Link href="/admin/orders" className={styles.actionBtn}>View All Orders</Link>
                    <Link href="/" target="_blank" className={styles.actionBtn}>View Storefront ↗</Link>
                </div>
            </div>
        </div>
    );
}
