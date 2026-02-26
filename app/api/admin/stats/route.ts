import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

async function isAdmin() {
    const c = await cookies();
    return !!c.get("admin_session");
}

export async function GET() {
    if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const [totalProducts, totalOrders, pendingOrders, orders] = await Promise.all([
        prisma.product.count({ where: { isActive: true } }),
        prisma.order.count(),
        prisma.order.count({ where: { status: "Pending" } }),
        prisma.order.findMany({ select: { total: true } }),
    ]);

    const revenue = orders.reduce((sum, o) => sum + o.total, 0);

    return NextResponse.json({ totalProducts, totalOrders, pendingOrders, revenue });
}
