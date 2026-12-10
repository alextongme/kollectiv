import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf } from "@/lib/sandbox";
import { checkText, profileRules, readBody } from "@/lib/validate";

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

  const body = await readBody(req);
  if (!body) {
    return NextResponse.json({ error: "Send the profile as a JSON object" }, { status: 400 });
  }
  const checked = checkText(body, profileRules);
  if ("error" in checked) {
    return NextResponse.json({ error: checked.error }, { status: 400 });
  }

  const data = checked.data;
  if (typeof data.email === "string") {
    // The email column is unique, so an emptied field is stored as no email.
    const email = data.email.trim();
    if (email !== "" && !/^[^@\s]+@[^@\s]+$/.test(email)) {
      return NextResponse.json({ error: "email must be an email address" }, { status: 400 });
    }
    data.email = email === "" ? null : email;
  }

  try {
    const artist = await prisma.artist.update({
      where: { id: viewer.artistId, sandbox: viewer.sandbox },
      data,
      select: publicFields,
    });
    return NextResponse.json(artist);
  } catch (err) {
    // P2002 is Prisma's code for a unique column that already holds the value.
    if ((err as { code?: string }).code === "P2002") {
      return NextResponse.json({ error: "That email is already in use" }, { status: 409 });
    }
    throw err;
  }
}
