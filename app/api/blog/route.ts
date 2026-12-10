import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visiblePosts } from "@/lib/sandbox";

export async function GET() {
  const viewer = viewerOf(await getServerSession(authOptions));
  const posts = await prisma.blogPost.findMany({
    where: visiblePosts(viewer),
    include: { artist: { select: { username: true, imageUrl: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  // Only a sandboxed sign-in may write, so nothing lands among the seed posts.
  const viewer = viewerOf(await getServerSession(authOptions));
  if (!viewer) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const post = await prisma.blogPost.create({
    data: {
      title: body.title,
      subtitle: body.subtitle,
      content: body.content,
      imageUrl: body.imageUrl,
      artistId: viewer.artistId,
      sandbox: viewer.sandbox,
    },
  });

  return NextResponse.json(post, { status: 201 });
}
