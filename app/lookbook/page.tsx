import { Metadata } from "next";
import LookbookHero from "@/components/lookbook/LookbookHero";
import ImageStorySequence from "@/components/lookbook/ImageStorySequence";

export const metadata: Metadata = {
    title: "Lookbook | The Architecture of Movement | ANOOUR",
    description: "Explore the cinematic editorial Lookbook featuring our contemporary Indian womenswear.",
};

export default function LookbookRoute() {
    return (
        <>
            <LookbookHero />
            <main>
                <ImageStorySequence />
            </main>
        </>
    );
}
