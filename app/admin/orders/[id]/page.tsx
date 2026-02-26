"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./order-detail.module.css";

const STATUSES = ["Pending", "Confirmed", "Shipped", "Delivered"];

const BADGE_CLASS: Record<string, string> = {
    Pending: styles.pending,
    Confirmed: styles.confirmed,
    Shipped: styles.shipped,
    Delivered: styles.delivered,
};

interface OrderItem {
    id: string;
    productId: string;
    quantity: number;
    size: string;
    price: number;
}

interface Order {
    id: string;
    email: string;
    total: number;
    status: string;
    address: string;
    createdAt: string;
    items: OrderItem[];
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [saving, setSaving] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState("");

    useEffect(() => {
        fetch(`/api/admin/orders/${params.id}`)
            .then(r => r.json())
            .then(d => { setOrder(d); setSelectedStatus(d.status); });
    }, [params.id]);

    const handleStatusUpdate = async () => {
        if (!order || selectedStatus === order.status) return;
        setSaving(true);
        const res = await fetch(`/api/admin/orders/${params.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: selectedStatus }),
        });
        if (res.ok) {
            const updated = await res.json();
            setOrder(prev => prev ? { ...prev, status: updated.status } : prev);
        }
        setSaving(false);
    };

    if (!order) return <p className={styles.loading}>Loading order...</p>;

    return (
        <div>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Order #{order.id.slice(-6).toUpperCase()}</h1>
                    <p className={styles.date}>{new Date(order.createdAt).toLocaleString("en-IN")}</p>
                </div>
                <button onClick={() => router.push("/admin/orders")} className={styles.backBtn}>
                    ← Back to Orders
                </button>
            </div>

            <div className={styles.grid}>
                {/* LEFT: Items */}
                <div className={styles.mainCol}>
                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Items Ordered</h2>
                        <table className={styles.itemTable}>
                            <thead>
                                <tr>
                                    <th>Product ID</th>
                                    <th>Size</th>
                                    <th>Qty</th>
                                    <th>Price</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.items.map(item => (
                                    <tr key={item.id}>
                                        <td className={styles.mono}>{item.productId.slice(-8)}</td>
                                        <td className={styles.center}>{item.size}</td>
                                        <td className={styles.center}>{item.quantity}</td>
                                        <td>₹{item.price.toLocaleString("en-IN")}</td>
                                        <td className={styles.bold}>₹{(item.price * item.quantity).toLocaleString("en-IN")}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className={styles.totalRow}>
                            <span>Total</span>
                            <span className={styles.totalAmount}>₹{order.total.toLocaleString("en-IN")}</span>
                        </div>
                    </div>
                </div>

                {/* RIGHT: Customer & Status */}
                <div className={styles.sideCol}>
                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Customer</h2>
                        <p className={styles.infoValue}>{order.email}</p>
                        {order.address && (
                            <p className={styles.address}>{order.address}</p>
                        )}
                    </div>

                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Order Status</h2>
                        <span className={`${styles.badge} ${BADGE_CLASS[order.status] || styles.pending}`}>
                            {order.status}
                        </span>

                        <div className={styles.statusUpdate}>
                            <label className={styles.label}>Update Status</label>
                            <select
                                className={styles.select}
                                value={selectedStatus}
                                onChange={e => setSelectedStatus(e.target.value)}
                            >
                                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <button
                                onClick={handleStatusUpdate}
                                className={styles.updateBtn}
                                disabled={saving || selectedStatus === order.status}
                            >
                                {saving ? "Updating..." : "Update Status"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
