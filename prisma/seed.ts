import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.event.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.artist.deleteMany();

  const demoHash = await bcrypt.hash("demo123", 10);

  // Demo user: the "Try demo" button signs in as this artist.
  // Photo: "Free man monkey gorilla costume", CC0, rawpixel.com/image/5926185
  const demo = await prisma.artist.create({
    data: {
      username: "mikedemo",
      password: demoHash,
      firstName: "Mike",
      lastName: "Demo",
      imageUrl: "/images/djs/mike-demo.jpg",
      bio: "Brooklyn's most dependable warm-up DJ. Four hundred unfinished demos, zero backups. The mask stays on until the headliner shows up.",
      email: "demo@thekollective.nyc",
    },
  });

  // The demo artist's own posts: the four a visitor can edit or delete after
  // "Try demo". Photos are real nights from Wikimedia Commons, credited in
  // lib/photo-credits.ts. The club list was checked in December 2026.
  await prisma.blogPost.createMany({
    data: [
      {
        title: "The Best DJ Equipment to Buy in 2026",
        subtitle: "From beginner controllers to pro CDJs — our picks this year",
        content:
          "Whether you're just starting out or upgrading your booth, the DJ gear landscape in 2026 has never been better. Here's what we're recommending.\n\nFor beginners, the Pioneer DDJ-FLX4 remains the best entry point. It's affordable, works with both Rekordbox and Serato, and the build quality punches way above its price. Pair it with a decent pair of headphones — the Audio-Technica ATH-M50x is still the move — and you're ready to start mixing.\n\nFor intermediate DJs ready to go standalone, the Denon SC Live 4 is a game-changer. Built-in speakers, streaming integration, and no laptop required. It's the all-in-one setup we wish existed five years ago.\n\nFor the pros, nothing touches the Pioneer CDJ-3000 and DJM-V10 combo. It's the industry standard for a reason. The jog wheels feel incredible, the sound quality is pristine, and nearly every club you play will have them.\n\nOther gear we're loving: the Teenage Engineering TX-6 for experimental sets, the Allen & Heath Xone:96 for analog warmth, and the Novation Launchpad X if you're doing live production.\n\nDon't sleep on good monitors either. The KRK Rokit 5 G4s or Yamaha HS5s will transform your bedroom practice sessions.",
        imageUrl: "/images/scenes/cdj-gear.jpg",
        artistId: demo.id,
        createdAt: new Date("2026-02-10T17:00:00Z"),
      },
      {
        title: "How to Throw a House Party That Actually Goes Off",
        subtitle: "A guide from people who've done it (many times)",
        content:
          "Throwing a great house party is an art form. It's not about having the biggest space or the most expensive sound system — it's about creating the right conditions for something magical to happen. Here's what we've learned.\n\nThe sound system matters more than you think. You don't need club-level gear, but a single Bluetooth speaker isn't going to cut it. A pair of powered speakers (even cheap ones like Mackie Thumps) on stands will transform the vibe. Point them at the dance floor, not the ceiling.\n\nLighting is everything. Kill the overheads. String lights, colored bulbs, or even a cheap LED par can will make any living room feel like a venue. Red and amber tones work best — nobody looks good under fluorescent lights.\n\nCurate the music. This is the most important one. Don't just throw on a playlist and hope for the best. Either DJ the party yourself or find someone who will. The energy arc matters: start mellow, build through the night, peak around 1-2AM, then wind it down.\n\nKitchen is always the social hub. Make sure there's space there for people to congregate. Cooler of drinks, some snacks, good conversation.\n\nInvite the right mix of people. You want connectors — people who know people, who'll introduce strangers to each other. A party is only as good as the people in it.\n\nSet an end time and stick to it. Neighbors are your long-term relationship. The party is one night. Respect both.",
        imageUrl: "/images/scenes/house-party.jpg",
        artistId: demo.id,
        createdAt: new Date("2026-04-07T16:00:00Z"),
      },
      {
        title: "10 NYC Clubs You Need to Visit Before You Die",
        subtitle: "The definitive guide to New York's best dancefloors",
        content:
          "New York City's club scene is the deepest in the world. Here are the spots we keep coming back to, every one of them open as we write this.\n\n1. Nowadays (Ridgewood, Queens). A big outdoor yard, and from mid-May to late October Mister Sunday takes it over. Great sound, great bookings, great people.\n\n2. Basement (Maspeth, Queens). Underneath Knockdown Center, with a Funktion-One system and a strict no-photos rule. Dark, sweaty, perfect. A second room, Studio, opened in 2022.\n\n3. Good Room (Greenpoint). Two rooms, Good Room and Bad Room, and consistently excellent bookings since 2014.\n\n4. Knockdown Center (Maspeth, Queens). For the big nights. The building went up in 1903 as a glass factory and later made doors, which is where the name comes from. When they go all out, the production rivals a European festival.\n\n/images/scenes/knockdown-center.jpg\n\n5. Public Records (Gowanus). The Sound Room was built with acoustic advice from Arup, there's a listening lounge called Upstairs on the second floor, and the café is plant-based. Culture.\n\n/images/scenes/public-records.jpg\n\n6. Bossa Nova Civic Club (Bushwick). Room for about 140 people, under the elevated J, M and Z tracks on Myrtle Avenue. The best small club in Brooklyn. If it's packed, that's because it's supposed to be.\n\n7. Elsewhere (Bushwick). A converted warehouse with several rooms and a rooftop, open since Halloween 2017.\n\n/images/scenes/elsewhere-brooklyn.jpg\n\n8. Pacha New York (East Williamsburg). The old Brooklyn Mirage site, reopened in June 2026 by the owners of Pacha Ibiza. The mega-venue, back.\n\n9. House of Yes (Bushwick). Not just a club — an experience. Circus performers, themed nights, and a crowd that comes to take part, not spectate.\n\n/images/scenes/house-of-yes.jpg\n\n10. Superior Ingredients (Williamsburg). In the building that used to be Output, with an indoor room and a roof deck looking straight at Manhattan.",
        imageUrl: "/images/scenes/knockdown-center.jpg",
        artistId: demo.id,
        createdAt: new Date("2026-06-02T16:00:00Z"),
      },
      {
        title: "The Best Ear Protection for Clubbing in 2026",
        subtitle: "Save your hearing without killing the vibe",
        content:
          "Let's be real: if you're going out regularly without ear protection, you're speedrunning tinnitus. The good news is that modern earplugs are invisible, comfortable, and actually preserve sound quality. Here's what we recommend.\n\nBest overall: Loop Experience Plus. These are the ones we see most often in DJ booths and on dancefloors. They reduce volume by about 18dB while keeping the music clear and balanced. The low-profile design means nobody will notice you're wearing them. Around $35.\n\nBest budget: Eargasm High Fidelity. Similar concept to Loop but about $10 cheaper. The sound reduction is slightly less even across frequencies, but for the price, they're excellent. Great starter pair.\n\nBest for DJs: ACS Custom Moulded. If you're DJing regularly or going out multiple times a week, invest in custom-moulded plugs. An audiologist takes an impression of your ear canal, and the result is a perfect fit with interchangeable filters for different dB reduction. They cost $150-200 but will last years.\n\nBest for festivals: Earos One. Designed specifically for live music with a unique open-ear design that feels like you're not wearing anything. 17dB reduction. Perfect for long days at outdoor festivals where comfort matters.\n\nPro tip: keep a pair on your keychain. You'll always have them when you need them. The Loop carrying case clips right on.\n\nYour future self will thank you. Tinnitus is permanent. Good earplugs are $30.",
        imageUrl: "/images/scenes/sound-system.jpg",
        artistId: demo.id,
        createdAt: new Date("2026-08-04T16:00:00Z"),
      },
    ],
  });

  console.log("Seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
