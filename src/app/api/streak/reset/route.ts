import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;

  await prisma.streak.updateMany({
    where: { userId },
    data: { isActive: false, endAt: new Date() },
  });

  return NextResponse.json({ message: "Streak reset!" });
}
