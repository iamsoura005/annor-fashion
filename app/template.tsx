"use client";

import { motion } from "framer-motion";

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
                duration: 0.9, // 900ms luxury page reveal
                ease: LUXURY_EASE as any
            }}
        >
            {/* 
        This ivory overlay mask fulfills the transition requirement smoothing out jumps.
        It starts opaque upon route mount and fades out graciously.
      */}
            <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE as any }}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "var(--bg-primary)", // Ivory background
                    zIndex: 9999,
                    pointerEvents: "none"
                }}
            />

            {children}
        </motion.div>
    );
}
