// The crew, posts and events that prisma/seed-more.ts adds.
//
// SUIMA is the site owner's own DJ name, with the owner's Spotify photo. Every
// other crew member is fictional, and each name was checked against a web
// search so that none belongs to a working DJ; their photos show hands, decks
// and silhouettes, never a face. Posts about real artists, labels and records
// state only facts checked against published sources, and quote no one.

const photo = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;
const avatar = (id: string) => photo(id, 800, 800);
const wide = (id: string) => photo(id, 1600, 1000);
const banner = (id: string) => photo(id, 1200, 675);

export type NewArtist = {
  username: string;
  firstName: string;
  lastName: string | null;
  imageUrl: string;
  bio: string;
  // The artists page lists the oldest member first.
  createdAt?: string;
};

export type NewPost = {
  title: string;
  subtitle: string;
  content: string;
  imageUrl: string;
  author: string;
  createdAt: string;
};

export type NewEvent = {
  title: string;
  description: string;
  imageUrl: string;
  artist: string;
  date: string;
  venue: string;
};

export const artists: NewArtist[] = [
  {
    username: "suima",
    firstName: "SUIMA",
    lastName: null,
    imageUrl: "https://i.scdn.co/image/ab6761610000e5ebb383b5360bab891c10f6ec8f",
    bio: "Hard house and eurodance. Host of THE KOLLECTIVE Radio.",
    createdAt: "2016-01-01T00:00:00Z",
  },
  {
    username: "kikiferro",
    firstName: "Kiki",
    lastName: "Ferro",
    imageUrl: avatar("1622386010273-646e12d1c02f"),
    bio: "Eurodance revivalist. Piano stabs, diva hooks, and no shame about either.",
  },
  {
    username: "mirafen",
    firstName: "Mira",
    lastName: "Fen",
    imageUrl: avatar("1777734448560-44bb5a6eab38"),
    bio: "Hands-up trance and late-90s Euro, played like it's the last night on earth.",
  },
  {
    username: "ozziequill",
    firstName: "Ozzie",
    lastName: "Quill",
    imageUrl: avatar("1651065699236-6a6885503943"),
    bio: "Hard house at 150. Pumping basslines, hoover stabs, no apologies.",
  },
  {
    username: "sodalung",
    firstName: "SODA LUNG",
    lastName: null,
    imageUrl: avatar("1688591677634-58dfdc60d62d"),
    bio: "Bouncy hard house and acid squelch from a Bushwick bedroom.",
  },
  {
    username: "lowtidelenny",
    firstName: "Lowtide",
    lastName: "Lenny",
    imageUrl: avatar("1558486084-0ff4fb6de6fb"),
    bio: "UK garage and speed garage. Two-step for people who can't sit still.",
  },
  {
    username: "dotmarlowe",
    firstName: "Dot",
    lastName: "Marlowe",
    imageUrl: avatar("1590920212394-a92a59d15f7f"),
    bio: "Shuffled two-step and R&B-flipped garage, mostly on vinyl.",
  },
  {
    username: "velvetquarry",
    firstName: "VELVET QUARRY",
    lastName: null,
    imageUrl: avatar("1572327918591-cd6d9e133b2e"),
    bio: "Hard techno at warehouse volume. Relentless, industrial, a little bit tender.",
  },
  {
    username: "junipercash",
    firstName: "Juniper",
    lastName: "Cash",
    imageUrl: avatar("1553190842-24c3f93ba116"),
    bio: "Warehouse house and disco edits. Brooklyn after hours, most weekends.",
  },
];

export const posts: NewPost[] = [
  {
    title: "Tidy Trax and the Sound of UK Hard House",
    subtitle: "How a Leeds label built a scene, and a weekender to go with it",
    content:
      "If hard house has a home address, it's in Leeds. Tidy Trax, the Leeds hard house label, has been putting out records since 1995.\n\nThe label was founded by Andy Pickles and Amadeus Mozart, who also DJ together as the Tidy Boys. Its sound is hard house through and through: pumping, bouncy, built for big rooms and long nights. It has put out more than 350 releases, and in 2005 its sister labels, Tidy Two and Untidy, folded into one label under the Tidy name.\n\nOne of the early ones even crossed over. The Handbaggers' “U Found Out” reached No. 8 on the UK dance chart in June 1996, and No. 55 on the main singles chart.\n\nTidy didn't stop at records. In 2002 it ran its first Tidy Weekender at Pontins in Prestatyn, North Wales, with around 1,700 people. By the fifth, nearly 4,000 were coming. A holiday camp full of hard house fans for a whole weekend is exactly as loud as it sounds.\n\nThe 25th-anniversary weekender, planned for July 2020, had to be postponed because of COVID. Twenty-five years of one sound is a commitment most labels never make.\n\nEvery time I drop a pumping bassline at 150, I'm borrowing from Leeds.",
    imageUrl: wide("1574154894072-18ba0d48321b"),
    author: "ozziequill",
    createdAt: "2026-03-24T16:00:00Z",
  },
  {
    title: "Why the Trance Breakdown Still Works",
    subtitle: "Thirty seconds of nothing, then everything",
    content:
      "Every trance record makes the same promise. Somewhere around the four-minute mark the kick drops out, the pads swell, and a melody you've half-heard a hundred times starts climbing. Nothing is happening. Everyone is waiting. Then the drums come back and the whole room loses it.\n\nI've been playing hands-up and late-90s Euro trance for years, and the breakdown is still the most powerful tool in my bag. Not because it's clever. Because it's honest. It tells a dancefloor exactly what's coming and dares them not to care.\n\nThe trick is restraint. Play three breakdowns back to back and they stop meaning anything. I build sets in long runs of driving, tough records, then let one big moment land every twenty minutes or so. The wait is the point.\n\nPeople call trance cheesy. Fine. Watch a warehouse full of people who swore they only listen to techno put their hands up on the drop, then tell me it's cheesy.\n\nThirty seconds of nothing. Then everything.",
    imageUrl: wide("1540039155733-5bb30b53aa14"),
    author: "mirafen",
    createdAt: "2026-04-21T16:00:00Z",
  },
  {
    title: "Todd Edwards Taught UK Garage How to Cut a Vocal",
    subtitle: "The New Jersey producer behind the chopped-up sound, and two Daft Punk records",
    content:
      "If you've ever heard a garage record where the vocal is chopped into a hundred tiny pieces and rebuilt into something new, you've heard Todd Edwards, even if you've never heard of him.\n\nEdwards grew up in New Jersey, near East Orange and Newark. His signature move is cutting vocal samples into fragments and layering them until the voice becomes an instrument, an idea he took partly from Marc “MK” Kinchen. Over a shuffling groove, it sounded like nothing else.\n\nThe sound landed hardest in London. UK producers including Grant Nelson, Dem 2 and Tuff & Jam picked up his shuffle, and it fed straight into speed garage and UK garage. British fans called him Todd the God, and Red Bull Music Academy counts him among the godfathers of UK garage.\n\nThen came Daft Punk. Edwards co-produced and sang on “Face to Face” from Discovery in 2001, and came back for “Fragments of Time” on Random Access Memories in 2013. That album won Album of the Year at the Grammys in 2014, with Edwards among its credited artists.\n\nIn 2020, Defected Records bought his catalogue of more than 140 productions. Start anywhere and listen for the cuts.\n\nEvery two-step record I own owes him something.",
    imageUrl: wide("1785061384417-62d8b3212f98"),
    author: "lowtidelenny",
    createdAt: "2026-05-19T16:00:00Z",
  },
  {
    title: "Sunrise Session: What a Rooftop at Dawn Taught Me",
    subtitle: "Recapping our June rooftop party in Greenpoint",
    content:
      "I've played a lot of sunrise sets. Saturday's was the first one where I watched the sky change colour over the Manhattan skyline while three hundred people refused to go home.\n\nWe started at 11PM with deep, warm house, nothing over 122. The plan was patience. Warehouse crowds are used to being hit hard from the first record, and I wanted to see what happened if we let the night breathe instead.\n\nAround 3AM it clicked. The disco edits came out, the tempo crept up, and the roof turned into one big, sweaty, singing thing. Someone brought a tambourine. I'm still not sure who.\n\nThen the light started coming up. If you've never heard a piano house record as the sun clears the skyline, I can't explain it. I played the most hopeful thing in my bag and looked up to see half the crowd filming the sky instead of the booth. Good. That's the right priority.\n\nThank you to everyone who came, to the building for having us, and to the neighbours for their patience. We'll be back on a roof next summer.",
    imageUrl: wide("1544586784-b9ee32edb3ff"),
    author: "junipercash",
    createdAt: "2026-06-16T16:00:00Z",
  },
  {
    title: "Digging for Disco Edits Without Going Broke",
    subtitle: "How to build a crate when records cost what they cost",
    content:
      "Disco and house records aren't cheap anymore. The classics get reissued at collector prices and the originals cost more than a night out. Here's how I keep my bag full without emptying my bank account.\n\nStart in the dollar bins. Nobody puts a sought-after record in a dollar bin on purpose, but plenty of great ones end up there by accident. Look for labels you don't know, producers on the back cover you do, and anything with an extended version or an instrumental on the B-side.\n\nBuy edits, not originals. A good edit takes a six-minute disco record, finds the best eight bars, and stretches them into something you can actually mix. Small labels and Bandcamp pages are full of them, and a digital edit often costs less than a drink.\n\nTrade with other DJs. Half my favourite records came out of someone else's crate in exchange for something from mine. Records want to be played, not stored.\n\nMake your own. If you can loop a break in any music software, you can make an edit. Some of the best moments in my sets are records nobody else has, because I made them on a Tuesday afternoon.\n\nThe point isn't to own the rarest copy. It's to have the right record at 4AM.",
    imageUrl: wide("1526394931762-90052e97b376"),
    author: "junipercash",
    createdAt: "2026-07-14T16:00:00Z",
  },
  {
    title: "Your First Hard Techno Night: A Survival Guide",
    subtitle: "Earplugs, water, and how to pace a six-hour set",
    content:
      "Hard techno is loud, fast, and relentless. That's the appeal. It's also why first-timers burn out by 2AM and spend the rest of the night on the curb. Here's how to last.\n\nEarplugs, every time. Long nights at club volume do lasting damage to your hearing, and hard techno rooms run loud. Musician's earplugs cut the volume without turning the music to mush. Keep a pair on your keys.\n\nPace yourself. Nobody dances at full intensity for six hours, including the DJ. Find the edge of the floor, step out for air, come back for the big moments. The set will still be going.\n\nDrink water. Ask the bar for tap water; any good party hands it out free. A cup an hour is a sensible baseline in a packed room.\n\nKnow how you're getting home. The subway runs all night in New York, but not often at 5AM. Work out your route before you need it.\n\nLook after the people around you. If someone looks wrong, find staff. That's the whole culture: we keep each other going.\n\nThen, once you've done all that, let go. The kick will take care of the rest.",
    imageUrl: wide("1783038746321-ba486725d4ae"),
    author: "velvetquarry",
    createdAt: "2026-08-25T16:00:00Z",
  },
  {
    title: "Rinse FM: From a Tower Block Kitchen to 106.8",
    subtitle: "How an east London pirate station carried garage, grime and dubstep",
    content:
      "Every scene needs somewhere to be heard. For UK garage, grime and dubstep, that place was often Rinse FM, and for most of its life it was illegal.\n\nRinse first went on air in 1994 from the kitchen of a council flat in Ingram House, in Bow, east London. Geeneus, sixteen at the time, founded it with Slimzee, with Target and Wiley alongside them.\n\nFor around sixteen years it ran as a pirate, moving from tower block to tower block to stay ahead of the authorities. It got serious enough that in 2005 Slimzee was handed a five-year ASBO banning him from the roofs of buildings over four storeys anywhere in Tower Hamlets.\n\nThe music moved as fast as the station did. Rinse started on jungle, moved into garage in the mid-nineties, carried key early grime shows in the early 2000s, and helped push dubstep through DJs like Skream. Rinse Recordings launched in 2003.\n\nThen the twist. In June 2010 Rinse was granted a community radio licence, and in February 2011 it began broadcasting legally on 106.8 FM.\n\nFrom a kitchen in Bow to a licensed frequency. Not bad for a station that started next to the kettle.",
    imageUrl: wide("1780939466776-0c4aa0476380"),
    author: "dotmarlowe",
    createdAt: "2026-09-15T16:00:00Z",
  },
  {
    title: "How I Build a Hard House Set",
    subtitle: "Bounce first, then acid, then chaos",
    content:
      "People think hard house is just fast. It isn't. It's bouncy, and bounce is a feeling you have to build, not a tempo you set.\n\nMy sets start around 145 BPM with the rolling, pumping stuff: big offbeat basslines, hoover stabs, a vocal hook if I can find one. You want the floor moving before you ask anything of it.\n\nThe middle hour is where the acid comes in. A squelching 303 line over a hard house groove is the best sound in dance music and I will not be taking questions. I push the tempo up a couple of BPM every few tracks, so nobody notices until they're doing 150 and grinning about it.\n\nThe last stretch is chaos. Harder kicks, shorter blends, quick cuts. By then the room has earned it.\n\nA few rules I don't break: never two hoover-heavy tracks in a row, always one record in the bag I've never played out, and drink water like it's part of the set. It is.\n\nBounce Theory on Saturday is my first headline night. Come find out if any of this works.",
    imageUrl: wide("1600102975337-e66752d32557"),
    author: "sodalung",
    createdAt: "2026-10-06T16:00:00Z",
  },
  {
    title: "DJ EZ and the 24-Hour Set",
    subtitle: "The garage legend who played a full day without a break, for charity",
    content:
      "Most DJs think a three-hour set is a long night. In February 2016, DJ EZ played for twenty-four hours straight.\n\nSome context first. EZ, real name Otis Roberts, is from Tottenham. In late 1999 Kiss 100 hired him from the pirate station Freek FM, and he went on to host a Kiss show for fourteen years. In January 2000 he mixed the first Pure Garage compilation, which went platinum, and he kept mixing the series until 2008. He mixed FabricLive 71 in 2013. If you learned what UK garage was from a CD, there's a good chance he mixed it.\n\nThen the marathon. From 6pm on Saturday 27 February to 6pm on Sunday 28 February 2016, EZ played without a break in Kennington, south London, streamed live by Boiler Room. The set raised around £58,000 for Cancer Research UK from more than six thousand donations.\n\nTwenty-four hours is longer than most club weekends, let alone one set. He did it in one go, for a good cause, in front of a camera.\n\nNext time someone tells you a two-hour slot is tiring, tell them about EZ.",
    imageUrl: wide("1783473479326-ec0a4df85f93"),
    author: "dotmarlowe",
    createdAt: "2026-10-20T16:00:00Z",
  },
  {
    title: "Garage Halloween, Recapped",
    subtitle: "Two-step, costumes, and a basement that turned into a sauna",
    content:
      "Halloween fell on a Saturday this year, so we did the only sensible thing: put Dot Marlowe in a basement on the Lower East Side with a crate of garage records and let the costumes do the rest.\n\nDot opened with shuffled two-step and R&B flips, the kind of records that make a room nod before it dances. By midnight the basement was full and the walls were sweating. By one, the speed garage came out and nobody was nodding anymore.\n\nThe costume count was serious. Three Matrix agents, a very committed traffic cone, and one guy dressed as a CDJ who did not get a moment of peace all night. He won best costume. Obviously.\n\nWhat I love about garage nights is that people come to dance with each other, not at the booth. Strangers two-stepping together at 2AM in a room the size of a living room is the whole reason we do this.\n\nThanks to Dot for a set we'll be talking about all winter, and to everyone who stayed till the lights came on. Dot and I go back to back in March. Bring the same energy.",
    imageUrl: wide("1784813489567-4a73078a0916"),
    author: "lowtidelenny",
    createdAt: "2026-11-03T16:00:00Z",
  },
  {
    title: "In Defense of the Key Change",
    subtitle: "The most shameless move in pop, and why eurodance got it right",
    content:
      "Near the end of a lot of nineties dance records, the whole song lifts. Same chorus, same words, one step higher. It's called a key change, and serious music people have spent thirty years sneering at it.\n\nI've played eurodance for years, and I'm here to say the key change is perfect.\n\nHere's why it works on a dancefloor. By the third chorus, the crowd knows every word. They've sung it twice. A key change gives them the same thing again, but brighter, like someone turned up the lights in the middle of the song. It's a reward for staying.\n\nIt's also completely shameless, which is the whole point of eurodance. These records weren't trying to be cool. They wanted you to have the best three and a half minutes of your week, and they used every trick going to get you there: piano stabs, rap verses, diva hooks and, when all else failed, a lift into a new key.\n\nWhen I make an edit, I sometimes add one where the original didn't have it. Purists hate it. The floor never does.\n\nCome to Eurodance Prom in January and I'll prove it.",
    imageUrl: wide("1788767722194-b09c018f0be9"),
    author: "kikiferro",
    createdAt: "2026-11-17T17:00:00Z",
  },
  {
    title: "Five Eurodance Records That Still Fill a Floor",
    subtitle: "Thirty years on, the choruses still win",
    content:
      "Eurodance never really went away. It just waited for the rest of us to stop pretending we were too cool for it. Here are five records I'd play at any party, and why they still work.\n\nSnap! — “Rhythm Is a Dancer” (1992). The German group's single spent six weeks at No. 1 in the UK and was the country's second best-selling single of 1992. That bassline is the blueprint.\n\n2 Unlimited — “No Limit” (1993). Two Belgian producers, Phil Wilde and Jean-Paul De Coster, and two Dutch vocalists, Ray Slijngaard and Anita Doth. Five weeks at No. 1 in the UK. Possibly the most efficient chorus ever written.\n\nHaddaway — “What Is Love” (1993). Haddaway was born in Trinidad and was based in Germany when it came out. The single peaked at No. 2 in the UK and was one of the ten best sellers of the year there. Thirty years on, it still empties the bar.\n\nAlice Deejay — “Better Off Alone” (1998). A Dutch project with Judith Pronk on vocals. It reached No. 2 in the UK in the summer of 1999. The riff does most of the work; the vocal finishes the job.\n\nEiffel 65 — “Blue (Da Ba Dee)” (1998). The Turin group went straight in at No. 1 in the UK in September 1999 and sold over a million copies there. You know every word. So does everyone else on the floor.\n\nAll five, and plenty more, are coming to Eurodance Prom in January.",
    imageUrl: wide("1514525253161-7a46d19cd819"),
    author: "kikiferro",
    createdAt: "2026-12-07T17:00:00Z",
  },
  {
    title: "THE KOLLECTIVE Radio, So Far",
    subtitle: "Eurodance, hard house, garage and hypertechno, one guest mix at a time",
    content:
      "THE KOLLECTIVE Radio started with a simple idea: one DJ, one mix, one sound we love. Eleven episodes in, it's the best map of what this crew actually plays.\n\nIt began with eurodance. Episode 001 was my own eurodance mix, and CØB followed with another on 002. Those two set the tone: big choruses, piano stabs, and records most people haven't heard on a proper sound system in years.\n\nThen the range opened up. Hayden brought hard house on 003, WILLY XO went to garage house on 005, and AR$ALAAN took 007 into eurotrance. I came back on 006 with more eurodance, and on 008 with a mix that runs eurodance into hard house.\n\nThe last three went harder still. INNSANE's hypertechno mix on 009, Callum Brown's hard house on 010 and SØLIDEK's hardgroove on 011 are the fastest, loudest stretch of the show so far.\n\nThe mixes are all on the Radio page, free, start to finish. Put one on before you go out, and tell us which sound you want more of.",
    imageUrl: wide("1470225620780-dba8ba36b745"),
    author: "suima",
    createdAt: "2026-12-08T17:00:00Z",
  },
];

// Dates are in UTC; the site shows them in New York time (UTC-5 in winter,
// UTC-4 in summer), so 2027-01-17T03:00:00Z is 10PM on Saturday, January 16.
export const events: NewEvent[] = [
  {
    title: "THE KOLLECTIVE presents: Kiki Ferro — Eurodance Prom",
    description:
      "Piano stabs, diva hooks, and every key change you forgot you loved. Dress like it's 1996. Prom royalty crowned at 2AM.",
    imageUrl: banner("1559424452-eeb3a13ffe2b"),
    artist: "kikiferro",
    date: "2027-01-17T03:00:00Z",
    venue: "Loft, Ridgewood",
  },
  {
    title: "THE KOLLECTIVE x Ozzie Quill: Hard House Hangover",
    description:
      "Pumping basslines and hoover stabs at 150 BPM. Valentine's weekend, for people who'd rather be on a dancefloor than at dinner.",
    imageUrl: banner("1761875002732-5140ada50d2a"),
    artist: "ozziequill",
    date: "2027-02-14T04:00:00Z",
    venue: "Warehouse, East Williamsburg",
  },
  {
    title: "THE KOLLECTIVE presents: Lowtide Lenny b2b Dot Marlowe — Two-Step Spring",
    description:
      "UK garage, speed garage, and R&B flips, back to back till close. Small room, big bass.",
    imageUrl: banner("1545128485-c400e7702796"),
    artist: "lowtidelenny",
    date: "2027-03-21T02:00:00Z",
    venue: "Basement bar, Lower East Side",
  },
  {
    title: "THE KOLLECTIVE x VELVET QUARRY: Six Hours",
    description:
      "One DJ, six hours, hard techno at warehouse volume. Address sent the day before. Earplugs at the door.",
    imageUrl: banner("1563784462386-044fd95e9852"),
    artist: "velvetquarry",
    date: "2027-04-18T03:00:00Z",
    venue: "Warehouse, Bushwick",
  },
  {
    title: "THE KOLLECTIVE presents: Juniper Cash — Sunrise Session",
    description:
      "Warm house and disco edits from 11PM until the sun came up over Manhattan. Three hundred people, one tambourine, nobody went home early.",
    imageUrl: banner("1470229722913-7c0e2dbbafd3"),
    artist: "junipercash",
    date: "2026-06-14T03:00:00Z",
    venue: "Rooftop, Greenpoint",
  },
  {
    title: "THE KOLLECTIVE x Mira Fen: Hands Up",
    description:
      "A sold-out loft, a broken AC, and every hand in the air for every trance breakdown. Mira closed on a 1999 anthem and nobody wanted the lights on.",
    imageUrl: banner("1578736641330-3155e606cd40"),
    artist: "mirafen",
    date: "2026-08-09T02:00:00Z",
    venue: "Loft, Ridgewood",
  },
  {
    title: "THE KOLLECTIVE presents: SODA LUNG — Bounce Theory",
    description:
      "SODA LUNG's first headline night: four hours of bouncy hard house and acid. The floor was still moving at 4AM.",
    imageUrl: banner("1788767722184-dd14764ded40"),
    artist: "sodalung",
    date: "2026-10-11T03:00:00Z",
    venue: "Warehouse, East Williamsburg",
  },
  {
    title: "THE KOLLECTIVE x Dot Marlowe: Garage Halloween",
    description:
      "Two-step, speed garage, and a basement that turned into a sauna. Best costume went to a guy dressed as a CDJ.",
    imageUrl: banner("1788767722241-3cd4fcdb75bc"),
    artist: "dotmarlowe",
    date: "2026-11-01T02:00:00Z",
    venue: "Basement bar, Lower East Side",
  },
];
