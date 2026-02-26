import ProductHero from "@/components/pdp/ProductHero";
import EditorialStory from "@/components/pdp/EditorialStory";
import ProductDetails from "@/components/pdp/ProductDetails";
import MovementParallax from "@/components/pdp/MovementParallax";
import TrustSignals from "@/components/pdp/TrustSignals";
import RelatedProducts from "@/components/pdp/RelatedProducts";
import PdpFooterCTA from "@/components/pdp/PdpFooterCTA";

export default function ProductDetail({ params }: { params: { id: string } }) {
    return (
        <>
            <ProductHero slug={params.id} />
            <EditorialStory />
            <ProductDetails />
            <MovementParallax />
            <TrustSignals />
            <RelatedProducts />
            <PdpFooterCTA />
        </>
    );
}
