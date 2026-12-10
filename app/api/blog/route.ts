import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visiblePosts } from "@/lib/sandbox";
import { checkText, postRules, readBody } from "@/lib/validate";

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

  const body = await readBody(req);
  if (!body) {
    return NextResponse.json({ error: "Send the post as a JSON object" }, { status: 400 });
  }
  const checked = checkText(body, postRules);
  if ("error" in checked) {
    return NextResponse.json({ error: checked.error }, { status: 400 });
  }

  const post = await prisma.blogPost.create({
    data: {
      ...checked.data,
      artistId: viewer.artistId,
      sandbox: viewer.sandbox,
    },
  });

  return NextResponse.json(post, { status: 201 });
}
