"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./admin-layout.module.css";

const navItems = [
    { label: "Dashboard", href: "/admin/dashboard", icon: "⊞" },
    { label: "Products", href: "/admin/products", icon: "◈" },
    { label: "Orders", href: "/admin/orders", icon: "◎" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        await fetch("/api/admin/auth/logout", { method: "POST" });
        router.push("/admin/login");
    };

    // Don't wrap login page in admin layout
    if (pathname === "/admin/login" || pathname === "/admin") {
        return <>{children}</>;
    }

    return (
        <div className={styles.shell}>
            <aside className={styles.sidebar}>
                <div className={styles.brand}>
                    <span className={styles.brandName}>ANOOUR</span>
                    <span className={styles.brandTag}>Admin</span>
                </div>

                <nav className={styles.nav}>
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navItem} ${pathname.startsWith(item.href) ? styles.active : ""}`}
                        >
                            <span className={styles.navIcon}>{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <button onClick={handleLogout} className={styles.logoutBtn}>
                    ⎋  Logout
                </button>
            </aside>

            <main className={styles.main}>
                {children}
            </main>
        </div>
    );
}
