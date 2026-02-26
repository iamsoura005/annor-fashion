import { getIronSession } from "iron-session";
import { cookies } from "next/headers";

export interface SessionData {
    isAdmin?: boolean;
}

export const sessionOptions = {
    password: process.env.SECRET_COOKIE_PASSWORD as string,
    cookieName: "admin_session",
    cookieOptions: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
    },
};

export async function getSession() {
    const session = await getIronSession<SessionData>(
        await cookies(),
        sessionOptions
    );
    return session;
}
