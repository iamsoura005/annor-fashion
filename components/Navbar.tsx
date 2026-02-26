"use client";

import React, { useState, memo } from "react";
import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import Link from "next/link";
import { Heart } from "lucide-react";
import styles from "./Navbar.module.css";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import ThemeSwitch from "@/components/ThemeSwitch";

const navLinks = [
    { name: "Collections", href: "/shop" },
    { name: "Shop", href: "/shop" },
    { name: "Craftsmanship", href: "/craft" },
    { name: "Lookbook", href: "/lookbook" },
    { name: "About", href: "/about" },
];

function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const { wishlistItems } = useWishlist();
    const { openCart } = useCart();

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    });

    // Interpolate opacity from 0 to 0.9 based on scroll position (0px to 150px)
    const bgOpacity = useTransform(scrollY, [0, 150], [0, 0.9]);

    // We'll apply this as an inline variable to override the module CSS background alpha
    const styleWithOpacity = {
        "--nav-bg-alpha": bgOpacity
    } as React.CSSProperties;

    return (
        <motion.header
            style={styleWithOpacity}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
            className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}
        >
            <div className={styles.container}>
                {/* Logo */}
                <Link href="/" className={styles.logoContainer}>
                    <motion.div
                        className={styles.logo}
                        animate={{ scale: isScrolled ? 0.96 : 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                        ANOOUR
                    </motion.div>
                </Link>

                {/* Navigation Links */}
                <nav className={styles.navLinks}>
                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href} className={styles.link}>
                            {link.name}
                            <span className={styles.underline} />
                        </Link>
                    ))}
                </nav>

                <div className={styles.ctaContainer}>
                    <Link href="/wishlist" className={styles.wishlistNavBtn} aria-label="View Wishlist">
                        <div className={styles.wishlistProxy}>
                            <Heart size={20} strokeWidth={1.5} color="currentColor" />
                            {wishlistItems.length > 0 && (
                                <span className={styles.wishlistBadge}>{wishlistItems.length}</span>
                            )}
                        </div>
                    </Link>
                    <ThemeSwitch />
                    <button className={styles.ctaButton} onClick={openCart}>
                        Add to Wardrobe
                    </button>
                </div>
            </div>
        </motion.header>
    );
}

export default memo(Navbar);
