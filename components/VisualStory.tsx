"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState, useCallback } from "react";
import styles from "./VisualStory.module.css";

export default function VisualStory() {
    const containerRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const [isMuted, setIsMuted] = useState(true);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.0, 1.08]);

    // IntersectionObserver — play when visible, pause when off-screen
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
                if (entry.isIntersecting) {
                    video.play().catch(() => { });
                } else {
                    video.pause();
                }
            },
            { threshold: 0.25 }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    // Hover: resume play on hover-in, pause on hover-out (unless scrolled into view)
    const handleMouseEnter = useCallback(() => {
        setIsHovered(true);
        videoRef.current?.play().catch(() => { });
    }, []);

    const handleMouseLeave = useCallback(() => {
        setIsHovered(false);
        if (!isInView) {
            videoRef.current?.pause();
        }
    }, [isInView]);

    // Scroll scrub: when user scrolls over the section, advance / rewind the video
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const unsubscribe = scrollYProgress.on("change", (v) => {
            if (!video.duration) return;
            // Map scroll 0→1 across a portion of the video (0% → 60%)
            const target = v * 0.6 * video.duration;
            // Only scrub when video is paused (hover takes precedence)
            if (video.paused && !isHovered) {
                video.currentTime = Math.min(target, video.duration - 0.01);
            }
        });

        return () => unsubscribe();
    }, [scrollYProgress, isHovered]);

    return (
        <section className={styles.section} ref={containerRef}>
            <div className={styles.container}>
                {/* Cinematic full-bleed video */}
                <motion.div
                    className={`${styles.videoContainer} smoothLayer`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] as any }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <motion.div
                        className={`${styles.parallaxWrapper} smoothLayer`}
                        style={{ y, scale }}
                    >
                        <video
                            ref={videoRef}
                            className={styles.cinemaVideo}
                            src="/brand-film.mp4"
                            muted={isMuted}
                            loop
                            playsInline
                            preload="metadata"
                            poster="https://images.pexels.com/videos/5368946/free-video-5368946.jpg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200"
                        />
                    </motion.div>

                    {/* Cinematic letterbox overlay */}
                    <div className={styles.letterboxTop} />
                    <div className={styles.letterboxBottom} />

                    {/* Gradient vignette */}
                    <div className={styles.vignette} />

                    {/* Hover label */}
                    <motion.div
                        className={styles.hoverLabel}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 8 }}
                        transition={{ duration: 0.4 }}
                    >
                        The Story of ANOOUR
                    </motion.div>

                    {/* Mute toggle */}
                    <button
                        className={styles.muteToggle}
                        onClick={() => setIsMuted((m) => !m)}
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                    >
                        {isMuted ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                <line x1="23" y1="9" x2="17" y2="15" />
                                <line x1="17" y1="9" x2="23" y2="15" />
                            </svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                            </svg>
                        )}
                    </button>
                </motion.div>

                {/* Supporting text */}
                <motion.div
                    className={styles.supportingContent}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as any, delay: 0.2 }}
                >
                    <ul className={styles.bulletPoints}>
                        <li>Rooted in Calcutta heritage</li>
                        <li>Small artisan runs</li>
                        <li>Made slowly, with intention</li>
                        <li>Craft meets modern elegance</li>
                    </ul>
                </motion.div>
            </div>
        </section>
    );
}
