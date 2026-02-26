"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../../product-form.module.css";

const CATEGORIES = ["ethnic", "contemporary", "bridal", "casual", "festive"];
const SIZES_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL"];

export default function EditProductPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        name: "", slug: "", description: "", price: "",
        category: "ethnic", image: "", sizes: ["XS", "S", "M", "L", "XL"], isActive: true,
    });

    const set = (key: string, value: any) => setForm(f => ({ ...f, [key]: value }));

    useEffect(() => {
        fetch(`/api/admin/products/${params.id}`)
            .then(r => r.json())
            .then(p => {
                setForm({
                    name: p.name, slug: p.slug, description: p.description,
                    price: String(p.price), category: p.category, image: p.image,
                    sizes: p.sizes ? p.sizes.split(",") : ["XS", "S", "M", "L", "XL"],
                    isActive: p.isActive,
                });
                setLoading(false);
            });
    }, [params.id]);

    const toggleSize = (size: string) => {
        set("sizes", form.sizes.includes(size)
            ? form.sizes.filter((s: string) => s !== size)
            : [...form.sizes, size]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        const res = await fetch(`/api/admin/products/${params.id}`, {
            method: "PATCH",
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
            setError("Save failed. Check all fields.");
            setSaving(false);
        }
    };

    if (loading) return <p style={{ color: "#aaa" }}>Loading product...</p>;

    return (
        <div>
            <div className={styles.pageHeader}>
                <h1 className={styles.title}>Edit Product</h1>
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
                                <input className={styles.input} value={form.name} onChange={e => set("name", e.target.value)} required />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Slug</label>
                                <input className={styles.input} value={form.slug} onChange={e => set("slug", e.target.value)} required />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Description *</label>
                                <textarea className={styles.textarea} rows={4} value={form.description} onChange={e => set("description", e.target.value)} required />
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Image</h2>
                            <div className={styles.field}>
                                <label className={styles.label}>Image URL or Path *</label>
                                <input className={styles.input} value={form.image} onChange={e => set("image", e.target.value)} required />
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
                                <input className={styles.input} type="number" value={form.price} onChange={e => set("price", e.target.value)} min={1} required />
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Category</h2>
                            <select className={styles.input} value={form.category} onChange={e => set("category", e.target.value)}>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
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
                                <input type="checkbox" checked={form.isActive} onChange={e => set("isActive", e.target.checked)} />
                                <span>Live on storefront</span>
                            </label>
                        </div>
                    </div>
                </div>

                {error && <p className={styles.error}>{error}</p>}
                <div className={styles.formActions}>
                    <button type="submit" className={styles.saveBtn} disabled={saving}>
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
}
