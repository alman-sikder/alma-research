import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  safeEqual,
  signSessionToken,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email || "").trim();
    const password = String(body?.password || "");

    const expectedEmail = process.env.ADMIN_EMAIL || "";
    const expectedPassword = process.env.ADMIN_PASSWORD || "";

    if (!expectedEmail || !expectedPassword) {
      return NextResponse.json(
        { error: "Admin credentials not configured on server." },
        { status: 500 }
      );
    }

    const emailOk = safeEqual(email.toLowerCase(), expectedEmail.toLowerCase());
    const passOk = safeEqual(password, expectedPassword);

    if (!emailOk || !passOk) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = signSessionToken(expectedEmail);
    const res = NextResponse.json({ ok: true, email: expectedEmail });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 400 });
  }
}
