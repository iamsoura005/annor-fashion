"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./cart/CartDrawer";
import { ReactNode } from "react";

export default function GlobalUI({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isCheckout = pathname === "/checkout";

    if (isCheckout) {
        return <main>{children}</main>;
    }

    return (
        <>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <CartDrawer />
        </>
    );
}
