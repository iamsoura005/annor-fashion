import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const order = await prisma.order.create({
            data: {
                email: body.email,
                total: body.total,
                items: {
                    create: body.items,
                },
            },
        });

        return Response.json(order);
    } catch (error) {
        console.error("Order creation failed:", error);
        return Response.json({ error: "Order creation failed" }, { status: 500 });
    }
}
