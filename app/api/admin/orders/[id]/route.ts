import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

async function isAdmin() {
    const c = await cookies();
    return !!c.get("admin_session");
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
    if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { id } = await params;
    const order = await prisma.order.findUnique({
        where: { id },
        include: { items: true },
    });
    if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(order);
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { id } = await params;
    const { status } = await req.json();
    const valid = ["Pending", "Confirmed", "Shipped", "Delivered"];
    if (!valid.includes(status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    const order = await prisma.order.update({ where: { id }, data: { status } });
    return NextResponse.json(order);
}
