import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf } from "@/lib/sandbox";

// The columns an account response may carry. The password hash is not one.
const publicFields = {
  id: true,
  username: true,
  firstName: true,
  lastName: true,
  bio: true,
  email: true,
  imageUrl: true,
  createdAt: true,
} as const;

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const artist = await prisma.artist.findUnique({
    where: { id: (session.user as any).artistId },
    select: publicFields,
  });

  return NextResponse.json(artist);
}

export async function PUT(req: Request) {
  // Only a sandboxed sign-in may write, so this only ever changes the visitor's own copy.
  const viewer = viewerOf(await getServerSession(authOptions));
  if (!viewer) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const artist = await prisma.artist.update({
    where: { id: viewer.artistId, sandbox: viewer.sandbox },
    data: {
      firstName: body.firstName,
      lastName: body.lastName,
      bio: body.bio,
      email: body.email,
      imageUrl: body.imageUrl,
    },
    select: publicFields,
  });

  return NextResponse.json(artist);
}
