import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visibleArtists } from "@/lib/sandbox";

export async function GET() {
  const viewer = viewerOf(await getServerSession(authOptions));
  const artists = await prisma.artist.findMany({
    where: visibleArtists(viewer),
    select: {
      id: true,
      username: true,
      firstName: true,
      lastName: true,
      imageUrl: true,
      bio: true,
    },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json(artists);
}
