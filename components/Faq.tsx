"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Faq.module.css";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question: "What makes ANOOUR different?",
        answer: "ANOOUR redefines modern Indian luxury by focusing on slow, intentional craftsmanship. We blend traditional Calcutta hand embroidery with contemporary, seasonless silhouettes designed for effortless elegance."
    },
    {
        question: "Are pieces handmade?",
        answer: "Yes. Every piece features meticulous hand embroidery executed by master artisans in Calcutta, ensuring each garment is unique and crafted with exceptional attention to detail."
    },
    {
        question: "How long does delivery take?",
        answer: "Because we prioritize mindful production and limited quantities, standard orders take 7-14 business days to be crafted and dispatched. Custom or bespoke pieces may take up to 3 weeks."
    },
    {
        question: "Do you produce limited quantities?",
        answer: "Yes. To maintain exclusivity, minimize waste, and ensure the highest quality, we produce our collections in highly limited batches."
    },
    {
        question: "What is your return policy?",
        answer: "We accept returns on unworn, standard-size garments within 14 days of delivery. Custom-made or altered pieces are final sale and cannot be returned."
    },
    {
        question: "How should I care for embroidered garments?",
        answer: "We recommend professional dry cleaning only for all our embroidered pieces. Store them in a breathable garment bag, away from direct sunlight, to preserve the delicate handwork."
    }
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className={styles.section} id="faq">
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any }}
                >
                    <h2 className={styles.title}>Frequently Asked Questions</h2>
                </motion.div>

                <div className={styles.faqList}>
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <motion.div
                                key={index}
                                className={styles.faqItem}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <button
                                    className={styles.questionBtn}
                                    onClick={() => toggleFaq(index)}
                                    aria-expanded={isOpen}
                                >
                                    <span className={styles.questionText}>{faq.question}</span>
                                    <motion.div
                                        animate={{ rotate: isOpen ? 180 : 0 }}
                                        transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] as any }}
                                        className={styles.iconWrapper}
                                    >
                                        <ChevronDown size={20} strokeWidth={1.5} />
                                    </motion.div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            key="content"
                                            initial="collapsed"
                                            animate="open"
                                            exit="collapsed"
                                            variants={{
                                                open: { opacity: 1, height: "auto" },
                                                collapsed: { opacity: 0, height: 0 }
                                            }}
                                            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] as any }}
                                            className={styles.answerContainer}
                                        >
                                            <p className={styles.answerText}>{faq.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
