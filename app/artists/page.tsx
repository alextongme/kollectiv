import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visibleArtists } from "@/lib/sandbox";
import { realName } from "@/lib/artist";
import { PageHeader } from "@/components/page-header";
import { canOptimize } from "@/lib/image-hosts";

export const dynamic = "force-dynamic";

export default async function ArtistsPage() {
  const viewer = viewerOf(await getServerSession(authOptions));
  const artists = await prisma.artist.findMany({
    where: visibleArtists(viewer),
    select: {
      id: true,
      username: true,
      firstName: true,
      lastName: true,
      imageUrl: true,
    },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="tone-aqua min-h-[85vh]">
      <PageHeader label="The crew" title="Artists" aside={`${artists.length} members`} />

      {artists.length > 0 ? (
        <ul className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-4 gap-y-10 px-5 py-14 sm:grid-cols-3 sm:gap-x-6 sm:px-8 sm:py-20 lg:grid-cols-4">
          {artists.map((artist) => {
            const name = realName(artist);
            return (
              <li key={artist.id}>
                <Link href={`/artists/${encodeURIComponent(artist.username)}`} className="group block">
                  <div className="relative aspect-square overflow-hidden rounded-sm border border-line bg-raised">
                    {artist.imageUrl ? (
                      <Image
                        src={artist.imageUrl}
                        unoptimized={!canOptimize(artist.imageUrl)}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                    ) : (
                      <div className="flex h-full items-end p-4" aria-hidden="true">
                        <span className="font-wide text-6xl font-black uppercase leading-none text-line">
                          {artist.username[0]}
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="font-wide mt-3 text-[15px] font-black uppercase leading-tight text-paper decoration-tone decoration-2 underline-offset-4 [overflow-wrap:anywhere] group-hocus:underline">
                    {artist.username}
                  </p>
                  {name && <p className="mt-1 text-[13px] text-muted">{name}</p>}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="flex min-h-[40vh] items-center justify-center">
          <p className="font-wide text-lg font-bold uppercase text-faint">No artists yet.</p>
        </div>
      )}
    </div>
  );
}
