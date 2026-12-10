import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visiblePosts, type Viewer } from "@/lib/sandbox";
import { checkText, parseId, postRules, readBody } from "@/lib/validate";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const id = parseId((await params).id);
  if (id === null) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const viewer = viewerOf(await getServerSession(authOptions));
  const post = await prisma.blogPost.findFirst({
    where: { id, ...visiblePosts(viewer) },
    include: { artist: { select: { username: true, imageUrl: true } } },
  });

  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(post);
}

// A post can be changed or removed only by the artist who wrote it, inside the
// same sandbox, so a seed post never changes. Answers with the refusal to send,
// or null when the signed-in artist owns the post.
async function refuseUnlessOwner(postId: number, viewer: NonNullable<Viewer>) {
  const post = await prisma.blogPost.findUnique({
    where: { id: postId },
    select: { artistId: true, sandbox: true },
  });
  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (post.artistId !== viewer.artistId || post.sandbox !== viewer.sandbox) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const viewer = viewerOf(await getServerSession(authOptions));
  if (!viewer) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = parseId((await params).id);
  if (id === null) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const refusal = await refuseUnlessOwner(id, viewer);
  if (refusal) return refusal;

  const body = await readBody(req);
  if (!body) {
    return NextResponse.json({ error: "Send the post as a JSON object" }, { status: 400 });
  }
  const checked = checkText(body, postRules);
  if ("error" in checked) {
    return NextResponse.json({ error: checked.error }, { status: 400 });
  }

  const post = await prisma.blogPost.update({ where: { id }, data: checked.data });

  return NextResponse.json(post);
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const viewer = viewerOf(await getServerSession(authOptions));
  if (!viewer) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = parseId((await params).id);
  if (id === null) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const refusal = await refuseUnlessOwner(id, viewer);
  if (refusal) return refusal;

  await prisma.blogPost.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
