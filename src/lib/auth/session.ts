import { createServerFn } from "@tanstack/react-start";
import {
	getSession,
	updateSession,
	clearSession,
} from "@tanstack/react-start/server";

// Session data type
export interface AdminSessionData {
	isLoggedIn: boolean;
	loginAt?: number;
}

// Session configuration
const sessionConfig = {
	password:
		process.env.SESSION_SECRET ||
		"this-is-a-development-secret-change-in-production-32chars",
	name: "tipsy-admin",
	maxAge: 60 * 60 * 24, // 24 hours
	cookie: {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax" as const,
		path: "/",
	},
};

// Server function to check if user is logged in
export const checkAuth = createServerFn({ method: "GET" }).handler(async () => {
	try {
		const session = await getSession<AdminSessionData>(sessionConfig);
		return {
			isLoggedIn: session.data?.isLoggedIn || false,
		};
	} catch {
		return { isLoggedIn: false };
	}
});

// Server function to login
export const login = createServerFn({ method: "POST" }).handler(async (ctx) => {
	const { password } = ctx.data as { password: string };
	const adminPassword = process.env.ADMIN_PASSWORD || "changeme";

	if (password !== adminPassword) {
		return { success: false, error: "Invalid password" };
	}

	// Update session with login data
	await updateSession<AdminSessionData>(sessionConfig, {
		isLoggedIn: true,
		loginAt: Date.now(),
	});

	return { success: true };
});

// Server function to logout
export const logout = createServerFn({ method: "POST" }).handler(async () => {
	await clearSession(sessionConfig);
	return { success: true };
});
