import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const user = await prisma.admin.findUnique({ where: { email } });

    if (user && user.passwordHash === password) {
      return NextResponse.json({
        success: true,
        role: user.role,
        name: user.name || user.email,
      });
    }

    return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 });
  } catch {
    return NextResponse.json({ success: false, error: "Login failed" }, { status: 500 });
  }
}
