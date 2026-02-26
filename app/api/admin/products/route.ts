import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { z } from "zod";

async function isAdmin() {
    const c = await cookies();
    return !!c.get("admin_session");
}

const ProductSchema = z.object({
    name: z.string().min(2),
    slug: z.string().min(2),
    description: z.string().min(10),
    price: z.number().int().positive(),
    category: z.string(),
    image: z.string().url().or(z.string().startsWith("/")),
    sizes: z.string().optional().default("XS,S,M,L,XL"),
    isActive: z.boolean().optional().default(true),
});

export async function GET() {
    if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json(products);
}

export async function POST(req: Request) {
    if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = ProductSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

    const product = await prisma.product.create({ data: parsed.data });
    return NextResponse.json(product, { status: 201 });
}
