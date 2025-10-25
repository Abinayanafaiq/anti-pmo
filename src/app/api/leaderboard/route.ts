import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Ambil semua streak aktif, urutkan berdasarkan startAt (terlama di atas)
    const leaderboard = await prisma.streak.findMany({
      where: { isActive: true },
      include: {
        user: {
          select: { name: true, email: true },
        },
      },
      orderBy: {
        startAt: "asc",
      },
    });

    // Hitung jumlah hari clean tiap user
    const data = leaderboard.map((item) => {
      const daysClean = Math.floor(
        (Date.now() - new Date(item.startAt).getTime()) / (1000 * 60 * 60 * 24)
      );
      return {
        name: item.user.name || "Anonymous",
        email: item.user.email,
        daysClean,
      };
    });

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch leaderboard" },
      { status: 500 }
    );
  }
}
