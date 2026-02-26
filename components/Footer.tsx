import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.topSection}>
                    <div className={styles.brandInfo}>
                        <h2 className={styles.logo}>ANOOUR</h2>
                        <p className={styles.description}>
                            Contemporary Indian womenswear rooted in Calcutta hand embroidery,
                            quiet luxury, and accessible craftsmanship.
                        </p>
                    </div>

                    <div className={styles.linksGrid}>
                        <div className={styles.linkColumn}>
                            <h4 className={styles.columnTitle}>Explore</h4>
                            <Link href="#shop">Shop</Link>
                            <Link href="#collections">Collections</Link>
                            <Link href="#about">About</Link>
                            <Link href="#craftsmanship">Craftsmanship</Link>
                        </div>

                        <div className={styles.linkColumn}>
                            <h4 className={styles.columnTitle}>Connect</h4>
                            <a href="mailto:hello@anoour.com">Contact</a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
                        </div>
                    </div>
                </div>

                <div className={styles.bottomSection}>
                    <p className={styles.copyright}>© {new Date().getFullYear()} ANOOUR. All rights reserved.</p>
                    <div className={styles.legalLinks}>
                        <Link href="#privacy">Privacy Policy</Link>
                        <Link href="#terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
