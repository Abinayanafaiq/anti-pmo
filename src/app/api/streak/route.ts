import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // buat file prisma.ts nanti
import { auth } from "@/lib/auth"; // kalau kamu pakai BetterAuth

// Mulai tantangan
export async function POST(req: Request) {
  const session = await auth.api.getSession(req);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;

  // Cek kalau sudah punya streak aktif
  const existing = await prisma.streak.findUnique({
    where: { userId },
  });

  if (existing && existing.isActive) {
    return NextResponse.json({ message: "Streak already active" });
  }

  const streak = await prisma.streak.upsert({
    where: { userId },
    update: { startAt: new Date(), isActive: true },
    create: {
      userId,
      startAt: new Date(),
      isActive: true,
    },
  });

  return NextResponse.json(streak);
}
