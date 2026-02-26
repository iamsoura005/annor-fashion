"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { ProductType } from "@/components/shop/ProductCard";

interface WishlistContextType {
    wishlistItems: ProductType[];
    addToWishlist: (product: ProductType) => void;
    removeFromWishlist: (productId: string) => void;
    isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
    const [wishlistItems, setWishlistItems] = useState<ProductType[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    // Load from local storage on mount
    useEffect(() => {
        const savedWishlist = localStorage.getItem("anoour_wishlist");
        if (savedWishlist) {
            try {
                setWishlistItems(JSON.parse(savedWishlist));
            } catch (e) {
                console.error("Failed to parse wishlist from local storage", e);
            }
        }
        setIsInitialized(true);
    }, []);

    // Save to local storage whenever wishlist changes
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem("anoour_wishlist", JSON.stringify(wishlistItems));
        }
    }, [wishlistItems, isInitialized]);

    const addToWishlist = (product: ProductType) => {
        setWishlistItems((prev) => {
            if (!prev.find((p) => p.id === product.id)) {
                return [...prev, product];
            }
            return prev;
        });
    };

    const removeFromWishlist = (productId: string) => {
        setWishlistItems((prev) => prev.filter((p) => p.id !== productId));
    };

    const isInWishlist = (productId: string) => {
        return wishlistItems.some((p) => p.id === productId);
    };

    return (
        <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error("useWishlist must be used within a WishlistProvider");
    }
    return context;
}
