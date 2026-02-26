import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const products = [
        {
            name: "Ivory Hand Embroidered Kurta",
            slug: "ivory-kurta",
            description: "Hand embroidered in Calcutta. Heritage techniques woven into a modern silhouette.",
            price: 14500,
            category: "ethnic",
            image: "/product-1.jpg"
        },
        {
            name: "Midnight Co-ord Set",
            slug: "midnight-coord",
            description: "Modern contemporary silhouette designed with minimalistic restraint.",
            price: 9800,
            category: "contemporary",
            image: "/product-3.jpg"
        },
        {
            name: "Burgundy Georgette Sharara Suit",
            slug: "burgundy-sharara",
            description: "Handcrafted flowing silhouette for modern occasions. Produced in limited artisan runs.",
            price: 18500,
            category: "ethnic",
            image: "/product-2.jpg"
        },
        {
            name: "Charcoal Structured Blazer",
            slug: "charcoal-blazer",
            description: "A tailored study in quiet luxury. Sharp lines, soft handfeel.",
            price: 22000,
            category: "contemporary",
            image: "/product-4.jpg"
        },
        {
            name: "Emerald Green Chanderi Set",
            slug: "emerald-chanderi",
            description: "Translucent Chanderi silk with golden zari border. The colour of quiet confidence.",
            price: 16500,
            category: "ethnic",
            image: "/product-5.jpg"
        },
        {
            name: "Dusty Rose Crepe Tunic",
            slug: "dusty-rose-tunic",
            description: "Understated blush with subtle pleating. Effortless everyday refinement.",
            price: 11500,
            category: "contemporary",
            image: "/product-6.jpg"
        }
    ];

    for (const p of products) {
        await prisma.product.upsert({
            where: { slug: p.slug },
            update: { ...p },
            create: { ...p },
        });
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
