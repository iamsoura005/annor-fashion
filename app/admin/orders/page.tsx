"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./orders.module.css";

interface Order {
    id: string;
    email: string;
    total: number;
    status: string;
    createdAt: string;
    items: { id: string; quantity: number; price: number }[];
}

const STATUS_COLORS: Record<string, string> = {
    Pending: "pending",
    Confirmed: "confirmed",
    Shipped: "shipped",
    Delivered: "delivered",
};

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        fetch("/api/admin/orders")
            .then(r => r.json())
            .then(d => { setOrders(d); setLoading(false); });
    }, []);

    const filtered = filter === "all" ? orders : orders.filter(o => o.status === filter);

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>Orders</h1>
                <div className={styles.filters}>
                    {["all", "Pending", "Confirmed", "Shipped", "Delivered"].map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`${styles.filterBtn} ${filter === f ? styles.activeFilter : ""}`}>
                            {f === "all" ? "All" : f}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? <p className={styles.loading}>Loading orders...</p> : (
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={7} className={styles.empty}>No orders found.</td></tr>
                            ) : filtered.map(o => (
                                <tr key={o.id}>
                                    <td className={styles.orderId}>#{o.id.slice(-6).toUpperCase()}</td>
                                    <td>{o.email}</td>
                                    <td className={styles.center}>{o.items.length}</td>
                                    <td className={styles.price}>₹{o.total.toLocaleString("en-IN")}</td>
                                    <td>
                                        <span className={`${styles.badge} ${styles[STATUS_COLORS[o.status] || "pending"]}`}>
                                            {o.status}
                                        </span>
                                    </td>
                                    <td className={styles.date}>{new Date(o.createdAt).toLocaleDateString("en-IN")}</td>
                                    <td>
                                        <Link href={`/admin/orders/${o.id}`} className={styles.viewBtn}>View</Link>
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
