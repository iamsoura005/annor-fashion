"use client";

import React, { memo } from "react";
import { useTheme } from "@/context/ThemeContext";
import styles from "./ThemeSwitch.module.css";

function ThemeSwitch() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <button
            className={styles.switch}
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
        >
            <span className={`${styles.knob} ${isDark ? styles.active : ""}`} />
        </button>
    );
}

export default memo(ThemeSwitch);
