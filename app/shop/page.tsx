import { Metadata } from "next";
import CollectionHero from "@/components/shop/CollectionHero";
import FilterBar from "@/components/shop/FilterBar";
import ProductGrid from "@/components/shop/ProductGrid";

export const metadata: Metadata = {
    title: "Shop Final Arrivals | ANOOUR",
    description: "Browse the latest contemporary Indian womenswear from ANOOUR.",
};

export default function ShopPatternRoute() {
    return (
        <>
            {/* Standard global layout is maintained by RootLayout (Navbar & Footer present) */}
            <CollectionHero />
            <FilterBar />
            <ProductGrid />
        </>
    );
}
