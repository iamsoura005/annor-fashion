import { Metadata } from "next";
import CraftHero from "@/components/craft/CraftHero";
import ProcessJourney from "@/components/craft/ProcessJourney";
import DetailImmersion from "@/components/craft/DetailImmersion";

export const metadata: Metadata = {
    title: "Craft & Heritage | ANOOUR",
    description: "Discover the Calcutta hand embroidery heritage and documentary-style artisanship behind ANOOUR.",
};

export default function CraftRoute() {
    return (
        <>
            <CraftHero />
            <main>
                <ProcessJourney />
                <DetailImmersion />
            </main>
        </>
    );
}
