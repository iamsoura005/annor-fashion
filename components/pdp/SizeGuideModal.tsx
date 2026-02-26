"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import styles from "./SizeGuideModal.module.css";
import { useEffect } from "react";

interface SizeGuideModalProps {
    onClose: () => void;
}

export default function SizeGuideModal({ onClose }: SizeGuideModalProps) {
    // Lock body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    const overlayVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.4 } }
    };

    const modalVariants = {
        hidden: { opacity: 0, y: "100%" },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] as any } }
    };

    return (
        <div className={styles.portal}>
            <motion.div
                className={styles.backdrop}
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                onClick={onClose}
            />

            <motion.div
                className={styles.modal}
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
            >
                <div className={styles.header}>
                    <h2 className={styles.title}>Sizing & Fit Guide</h2>
                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close guide">
                        <X size={24} strokeWidth={1} />
                    </button>
                </div>

                <div className={styles.content}>
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>The Fit: Relaxed Structured</h3>
                        <p className={styles.text}>
                            This silhouette is designed to skim the body without clinging. It features dropped shoulders and a subtle A-line flare, offering ease of movement while maintaining a sharp, tailored appearance.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Model Reference</h3>
                        <div className={styles.modelInfo}>
                            <p className={styles.text}><strong>Height:</strong> 5'9" (175 cm)</p>
                            <p className={styles.text}><strong>Wearing Size:</strong> Small (S)</p>
                        </div>
                    </section>

                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Garment Measurements (Inches)</h3>
                        <div className={styles.tableRef}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Size</th>
                                        <th>Bust</th>
                                        <th>Waist</th>
                                        <th>Hip</th>
                                        <th>Length</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>XS</td>
                                        <td>32 - 34</td>
                                        <td>26 - 28</td>
                                        <td>34 - 36</td>
                                        <td>48</td>
                                    </tr>
                                    <tr>
                                        <td>S</td>
                                        <td>34 - 36</td>
                                        <td>28 - 30</td>
                                        <td>36 - 38</td>
                                        <td>48</td>
                                    </tr>
                                    <tr>
                                        <td>M</td>
                                        <td>36 - 38</td>
                                        <td>30 - 32</td>
                                        <td>38 - 40</td>
                                        <td>48.5</td>
                                    </tr>
                                    <tr>
                                        <td>L</td>
                                        <td>38 - 40</td>
                                        <td>32 - 34</td>
                                        <td>40 - 42</td>
                                        <td>48.5</td>
                                    </tr>
                                    <tr>
                                        <td>XL</td>
                                        <td>40 - 42</td>
                                        <td>34 - 36</td>
                                        <td>42 - 44</td>
                                        <td>49</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className={styles.measuringNote}>
                            * Please note these are garment measurements. We recommend allowing 1-2 inches of ease depending on your preferred fit. If between sizes, choose the larger size for a relaxed look, or the smaller size for a more tailored fit.
                        </p>
                    </section>

                    <div className={styles.reassurance}>
                        <p>Need further sizing assistance? Our stylists are available to help you find your perfect fit.</p>
                        <a href="mailto:concierge@anoour.com" className={styles.contactLink}>Contact Concierge</a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
