import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminEmail || !adminPassword) {
            return NextResponse.json({ error: "Admin credentials not configured" }, { status: 500 });
        }

        if (email !== adminEmail || password !== adminPassword) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        const session = await getSession();
        session.isAdmin = true;
        await session.save();

        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: "Login failed" }, { status: 500 });
    }
}
