"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,                              // Updated for faster response
      easing: (t) => 1 - Math.pow(1 - t, 3),     // Cubic ease-out: fast start, soft landing
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,                       // Standard scale
      touchMultiplier: 1.0,
      syncTouch: false,                           // CRITICAL: Respect native mobile physics
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
