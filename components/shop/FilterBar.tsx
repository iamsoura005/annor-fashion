"use client";

import { useState, useEffect } from "react";
import styles from "./FilterBar.module.css";
import { ChevronDown } from "lucide-react";

export default function FilterBar() {
    const [isSticky, setIsSticky] = useState(false);

    // Monitor scroll to apply sticky drop shadow
    useEffect(() => {
        const handleScroll = () => {
            // 75vh of Hero approx 600px, we apply sticky state styling after a small threshold
            if (window.scrollY > window.innerHeight * 0.7 - 50) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className={`${styles.wrapper} ${isSticky ? styles.stickyActive : ""}`}>
            <div className={styles.container}>
                <div className={styles.leftFilters}>
                    <button className={styles.filterBtn}>
                        Category <ChevronDown size={14} strokeWidth={1.5} />
                    </button>
                    <button className={styles.filterBtn}>
                        Size <ChevronDown size={14} strokeWidth={1.5} />
                    </button>
                    <button className={styles.filterBtn}>
                        Occasion <ChevronDown size={14} strokeWidth={1.5} />
                    </button>
                </div>

                <div className={styles.rightFilters}>
                    <span className={styles.sortLabel}>Sort:</span>
                    <button className={`${styles.sortBtn} ${styles.activeSort}`}>Latest</button>
                    <button className={styles.sortBtn}>Recommended</button>
                    <button className={styles.sortBtn}>Price</button>
                </div>
            </div>
        </div>
    );
}
