import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { id: Number(id) },
    include: { artist: { select: { username: true, imageUrl: true } } },
  });

  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(post);
}

// A post can be changed or removed only by the artist who wrote it. Answers
// with the refusal to send, or null when the signed-in artist owns the post.
async function refuseUnlessOwner(postId: number, artistId: number) {
  const post = await prisma.blogPost.findUnique({
    where: { id: postId },
    select: { artistId: true },
  });
  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (post.artistId !== artistId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const refusal = await refuseUnlessOwner(Number(id), (session.user as any).artistId);
  if (refusal) return refusal;

  const body = await req.json();
  const post = await prisma.blogPost.update({
    where: { id: Number(id) },
    data: {
      title: body.title,
      subtitle: body.subtitle,
      content: body.content,
      imageUrl: body.imageUrl,
    },
  });

  return NextResponse.json(post);
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const refusal = await refuseUnlessOwner(Number(id), (session.user as any).artistId);
  if (refusal) return refusal;

  await prisma.blogPost.delete({ where: { id: Number(id) } });
  return NextResponse.json({ ok: true });
}
