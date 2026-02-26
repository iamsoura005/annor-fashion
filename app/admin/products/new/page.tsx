"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../product-form.module.css";

const CATEGORIES = ["ethnic", "contemporary", "bridal", "casual", "festive"];
const SIZES_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL"];

export default function NewProductPage() {
    const router = useRouter();
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        name: "",
        slug: "",
        description: "",
        price: "",
        category: "ethnic",
        image: "",
        sizes: ["XS", "S", "M", "L", "XL"],
        isActive: true,
    });

    const set = (key: string, value: any) => setForm(f => ({ ...f, [key]: value }));

    const autoSlug = (name: string) =>
        name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

    const handleNameChange = (name: string) => {
        set("name", name);
        if (!form.slug || form.slug === autoSlug(form.name)) {
            set("slug", autoSlug(name));
        }
    };

    const toggleSize = (size: string) => {
        set("sizes", form.sizes.includes(size)
            ? form.sizes.filter(s => s !== size)
            : [...form.sizes, size]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        const res = await fetch("/api/admin/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...form,
                price: parseInt(form.price),
                sizes: form.sizes.join(","),
            }),
        });

        if (res.ok) {
            router.push("/admin/products");
        } else {
            const data = await res.json();
            setError(JSON.stringify(data.error));
            setSaving(false);
        }
    };

    return (
        <div>
            <div className={styles.pageHeader}>
                <h1 className={styles.title}>Add New Product</h1>
                <button type="button" onClick={() => router.push("/admin/products")} className={styles.backBtn}>
                    ← Back to Products
                </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.grid}>
                    <div className={styles.mainCol}>
                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Basic Info</h2>
                            <div className={styles.field}>
                                <label className={styles.label}>Product Name *</label>
                                <input className={styles.input} value={form.name}
                                    onChange={e => handleNameChange(e.target.value)} required />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Slug (URL) *</label>
                                <input className={styles.input} value={form.slug}
                                    onChange={e => set("slug", e.target.value)} required />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Description *</label>
                                <textarea className={styles.textarea} rows={4} value={form.description}
                                    onChange={e => set("description", e.target.value)} required />
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Image</h2>
                            <div className={styles.field}>
                                <label className={styles.label}>Image URL or Path *</label>
                                <input className={styles.input} value={form.image}
                                    onChange={e => set("image", e.target.value)}
                                    placeholder="/product-1.jpg or https://..." required />
                                <p className={styles.hint}>Enter a public URL or a /public folder path like /product-1.jpg</p>
                            </div>
                            {form.image && (
                                <div className={styles.imagePreview}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={form.image} alt="preview" style={{ maxHeight: "200px", objectFit: "cover", borderRadius: "8px" }} />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className={styles.sideCol}>
                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Pricing</h2>
                            <div className={styles.field}>
                                <label className={styles.label}>Price (₹) *</label>
                                <input className={styles.input} type="number" value={form.price}
                                    onChange={e => set("price", e.target.value)} min={1} required />
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Category</h2>
                            <div className={styles.field}>
                                <select className={styles.input} value={form.category}
                                    onChange={e => set("category", e.target.value)}>
                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Available Sizes</h2>
                            <div className={styles.sizeGrid}>
                                {SIZES_OPTIONS.map(size => (
                                    <button key={size} type="button"
                                        className={`${styles.sizeChip} ${form.sizes.includes(size) ? styles.sizeActive : ""}`}
                                        onClick={() => toggleSize(size)}>
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Visibility</h2>
                            <label className={styles.toggle}>
                                <input type="checkbox" checked={form.isActive}
                                    onChange={e => set("isActive", e.target.checked)} />
                                <span>Live on storefront</span>
                            </label>
                        </div>
                    </div>
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <div className={styles.formActions}>
                    <button type="submit" className={styles.saveBtn} disabled={saving}>
                        {saving ? "Saving..." : "Save Product"}
                    </button>
                </div>
            </form>
        </div>
    );
}
