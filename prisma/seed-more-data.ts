// The crew, posts and events that prisma/seed-more.ts adds.
//
// SUIMA is the site owner's own DJ name, with the owner's Spotify photo. Every
// other crew member is fictional, and each name was checked against a web
// search so that none belongs to a working DJ; their photos show hands, decks
// and silhouettes, never a face. Posts about real artists, clubs, labels and
// records state only facts checked against published sources (December 2026),
// and quote no one.
//
// Post and event photos are real clubs, parties and DJs from Wikimedia Commons,
// saved in public/images/scenes and credited in lib/photo-credits.ts. A YouTube
// link or a photo path on a line of its own becomes a player or a photo in the
// post (lib/post-blocks.ts); every video is the official upload.

const photo = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;
const avatar = (id: string) => photo(id, 800, 800);
const scene = (slot: string) => `/images/scenes/${slot}.jpg`;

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
    imageUrl: scene("hard-house-rave"),
    author: "ozziequill",
    createdAt: "2026-03-24T16:00:00Z",
  },
  {
    title: "Why the Trance Breakdown Still Works",
    subtitle: "Thirty seconds of nothing, then everything",
    content:
      "Every trance record makes the same promise. Somewhere around the four-minute mark the kick drops out, the pads swell, and a melody you've half-heard a hundred times starts climbing. Nothing is happening. Everyone is waiting. Then the drums come back and the whole room loses it.\n\nI've been playing hands-up and late-90s Euro trance for years, and the breakdown is still the most powerful tool in my bag. Not because it's clever. Because it's honest. It tells a dancefloor exactly what's coming and dares them not to care.\n\nThe trick is restraint. Play three breakdowns back to back and they stop meaning anything. I build sets in long runs of driving, tough records, then let one big moment land every twenty minutes or so. The wait is the point.\n\nPeople call trance cheesy. Fine. Watch a warehouse full of people who swore they only listen to techno put their hands up on the drop, then tell me it's cheesy.\n\nThirty seconds of nothing. Then everything.",
    imageUrl: scene("trance-crowd"),
    author: "mirafen",
    createdAt: "2026-04-21T16:00:00Z",
  },
  {
    title: "Todd Edwards Taught UK Garage How to Cut a Vocal",
    subtitle: "The New Jersey producer behind the chopped-up sound, and two Daft Punk records",
    content:
      "If you've ever heard a garage record where the vocal is chopped into a hundred tiny pieces and rebuilt into something new, you've heard Todd Edwards, even if you've never heard of him.\n\nEdwards grew up in New Jersey, near East Orange and Newark. His signature move is cutting vocal samples into fragments and layering them until the voice becomes an instrument, an idea he took partly from Marc “MK” Kinchen. Over a shuffling groove, it sounded like nothing else.\n\nThe sound landed hardest in London. UK producers including Grant Nelson, Dem 2 and Tuff & Jam picked up his shuffle, and it fed straight into speed garage and UK garage. British fans called him Todd the God, and Red Bull Music Academy counts him among the godfathers of UK garage.\n\nThen came Daft Punk. Edwards co-produced and sang on “Face to Face” from Discovery in 2001, and came back for “Fragments of Time” on Random Access Memories in 2013. That album won Album of the Year at the Grammys in 2014, with Edwards among its credited artists.\n\nhttps://www.youtube.com/watch?v=dKJfJMMsqX4\n\nIn 2020, Defected Records bought his catalogue of more than 140 productions. Start anywhere and listen for the cuts. His 2012 Boiler Room set in London is a good place to begin.\n\nhttps://www.youtube.com/watch?v=W5dB-cV6F10\n\nEvery two-step record I own owes him something.",
    imageUrl: scene("todd-edwards"),
    author: "lowtidelenny",
    createdAt: "2026-05-19T16:00:00Z",
  },
  {
    title: "Sunrise Session: What a Rooftop at Dawn Taught Me",
    subtitle: "Recapping our June rooftop party in Greenpoint",
    content:
      "I've played a lot of sunrise sets. Saturday's was the first one where I watched the sky change colour over the Manhattan skyline while three hundred people refused to go home.\n\nWe started at 11PM with deep, warm house, nothing over 122. The plan was patience. Warehouse crowds are used to being hit hard from the first record, and I wanted to see what happened if we let the night breathe instead.\n\nAround 3AM it clicked. The disco edits came out, the tempo crept up, and the roof turned into one big, sweaty, singing thing. Someone brought a tambourine. I'm still not sure who.\n\nThen the light started coming up. If you've never heard a piano house record as the sun clears the skyline, I can't explain it. I played the most hopeful thing in my bag and looked up to see half the crowd filming the sky instead of the booth. Good. That's the right priority.\n\nThank you to everyone who came, to the building for having us, and to the neighbours for their patience. We'll be back on a roof next summer.",
    imageUrl: scene("rooftop-party"),
    author: "junipercash",
    createdAt: "2026-06-16T16:00:00Z",
  },
  {
    title: "Digging for Disco Edits Without Going Broke",
    subtitle: "How to build a crate when records cost what they cost",
    content:
      "Disco and house records aren't cheap anymore. The classics get reissued at collector prices and the originals cost more than a night out. Here's how I keep my bag full without emptying my bank account.\n\nStart in the dollar bins. Nobody puts a sought-after record in a dollar bin on purpose, but plenty of great ones end up there by accident. Look for labels you don't know, producers on the back cover you do, and anything with an extended version or an instrumental on the B-side.\n\nBuy edits, not originals. A good edit takes a six-minute disco record, finds the best eight bars, and stretches them into something you can actually mix. Small labels and Bandcamp pages are full of them, and a digital edit often costs less than a drink.\n\nTrade with other DJs. Half my favourite records came out of someone else's crate in exchange for something from mine. Records want to be played, not stored.\n\nMake your own. If you can loop a break in any music software, you can make an edit. Some of the best moments in my sets are records nobody else has, because I made them on a Tuesday afternoon.\n\nThe point isn't to own the rarest copy. It's to have the right record at 4AM.",
    imageUrl: scene("record-crates"),
    author: "junipercash",
    createdAt: "2026-07-14T16:00:00Z",
  },
  {
    title: "Your First Hard Techno Night: A Survival Guide",
    subtitle: "Earplugs, water, and how to pace a six-hour set",
    content:
      "Hard techno is loud, fast, and relentless. That's the appeal. It's also why first-timers burn out by 2AM and spend the rest of the night on the curb. Here's how to last.\n\nEarplugs, every time. Long nights at club volume do lasting damage to your hearing, and hard techno rooms run loud. Musician's earplugs cut the volume without turning the music to mush. Keep a pair on your keys.\n\nPace yourself. Nobody dances at full intensity for six hours, including the DJ. Find the edge of the floor, step out for air, come back for the big moments. The set will still be going.\n\nDrink water. Ask the bar for tap water; any good party hands it out free. A cup an hour is a sensible baseline in a packed room.\n\nKnow how you're getting home. The subway runs all night in New York, but not often at 5AM. Work out your route before you need it.\n\nLook after the people around you. If someone looks wrong, find staff. That's the whole culture: we keep each other going.\n\nThen, once you've done all that, let go. The kick will take care of the rest.",
    imageUrl: scene("festival-techno"),
    author: "velvetquarry",
    createdAt: "2026-08-25T16:00:00Z",
  },
  {
    title: "Rinse FM: From a Tower Block Kitchen to 106.8",
    subtitle: "How an east London pirate station carried garage, grime and dubstep",
    content:
      "Every scene needs somewhere to be heard. For UK garage, grime and dubstep, that place was often Rinse FM, and for most of its life it was illegal.\n\nRinse first went on air in 1994 from the kitchen of a council flat in Ingram House, in Bow, east London. Geeneus, sixteen at the time, founded it with Slimzee, with Target and Wiley alongside them.\n\nFor around sixteen years it ran as a pirate, moving from tower block to tower block to stay ahead of the authorities. It got serious enough that in 2005 Slimzee was handed a five-year ASBO banning him from the roofs of buildings over four storeys anywhere in Tower Hamlets.\n\nThe music moved as fast as the station did. Rinse started on jungle, moved into garage in the mid-nineties, carried key early grime shows in the early 2000s, and helped push dubstep through DJs like Skream. Rinse Recordings launched in 2003.\n\nThen the twist. In June 2010 Rinse was granted a community radio licence, and in February 2011 it began broadcasting legally on 106.8 FM.\n\nFrom a kitchen in Bow to a licensed frequency. Not bad for a station that started next to the kettle.",
    imageUrl: scene("rinse-fm"),
    author: "dotmarlowe",
    createdAt: "2026-09-15T16:00:00Z",
  },
  {
    title: "How I Build a Hard House Set",
    subtitle: "Bounce first, then acid, then chaos",
    content:
      "People think hard house is just fast. It isn't. It's bouncy, and bounce is a feeling you have to build, not a tempo you set.\n\nMy sets start around 145 BPM with the rolling, pumping stuff: big offbeat basslines, hoover stabs, a vocal hook if I can find one. You want the floor moving before you ask anything of it.\n\nThe middle hour is where the acid comes in. A squelching 303 line over a hard house groove is the best sound in dance music and I will not be taking questions. I push the tempo up a couple of BPM every few tracks, so nobody notices until they're doing 150 and grinning about it.\n\nThe last stretch is chaos. Harder kicks, shorter blends, quick cuts. By then the room has earned it.\n\nA few rules I don't break: never two hoover-heavy tracks in a row, always one record in the bag I've never played out, and drink water like it's part of the set. It is.\n\nBounce Theory on Saturday is my first headline night. Come find out if any of this works.",
    imageUrl: scene("dj-hands-cdj"),
    author: "sodalung",
    createdAt: "2026-10-06T16:00:00Z",
  },
  {
    title: "DJ EZ and the 24-Hour Set",
    subtitle: "The garage legend who played a full day without a break, for charity",
    content:
      "Most DJs think a three-hour set is a long night. In February 2016, DJ EZ played for twenty-four hours straight.\n\nSome context first. EZ, real name Otis Roberts, is from Tottenham. In late 1999 Kiss 100 hired him from the pirate station Freek FM, and he went on to host a Kiss show for fourteen years. In January 2000 he mixed the first Pure Garage compilation, which went platinum, and he kept mixing the series until 2008. He mixed FabricLive 71 in 2013. If you learned what UK garage was from a CD, there's a good chance he mixed it.\n\nThen the marathon. From 6pm on Saturday 27 February to 6pm on Sunday 28 February 2016, EZ played without a break in Kennington, south London, streamed live by Boiler Room. The set raised around £58,000 for Cancer Research UK from more than six thousand donations.\n\nTwenty-four hours is longer than most club weekends, let alone one set. He did it in one go, for a good cause, in front of a camera.\n\nThe twenty-four hours aren't online in one piece, but his 2014 Boiler Room set in London is, all three and a half hours of it.\n\nhttps://www.youtube.com/watch?v=OraL6lKoyXE\n\nNext time someone tells you a two-hour slot is tiring, tell them about EZ.",
    imageUrl: scene("dj-ez"),
    author: "dotmarlowe",
    createdAt: "2026-10-20T16:00:00Z",
  },
  {
    title: "Garage Halloween, Recapped",
    subtitle: "Two-step, costumes, and a basement that turned into a sauna",
    content:
      "Halloween fell on a Saturday this year, so we did the only sensible thing: put Dot Marlowe in a basement on the Lower East Side with a crate of garage records and let the costumes do the rest.\n\nDot opened with shuffled two-step and R&B flips, the kind of records that make a room nod before it dances. By midnight the basement was full and the walls were sweating. By one, the speed garage came out and nobody was nodding anymore.\n\nThe costume count was serious. Three Matrix agents, a very committed traffic cone, and one guy dressed as a CDJ who did not get a moment of peace all night. He won best costume. Obviously.\n\nWhat I love about garage nights is that people come to dance with each other, not at the booth. Strangers two-stepping together at 2AM in a room the size of a living room is the whole reason we do this.\n\nThanks to Dot for a set we'll be talking about all winter, and to everyone who stayed till the lights came on. Dot and I go back to back in March. Bring the same energy.",
    imageUrl: scene("costume-party"),
    author: "lowtidelenny",
    createdAt: "2026-11-03T16:00:00Z",
  },
  {
    title: "In Defense of the Key Change",
    subtitle: "The most shameless move in pop, and why eurodance got it right",
    content:
      "Near the end of a lot of nineties dance records, the whole song lifts. Same chorus, same words, one step higher. It's called a key change, and serious music people have spent thirty years sneering at it.\n\nI've played eurodance for years, and I'm here to say the key change is perfect.\n\nHere's why it works on a dancefloor. By the third chorus, the crowd knows every word. They've sung it twice. A key change gives them the same thing again, but brighter, like someone turned up the lights in the middle of the song. It's a reward for staying.\n\nIt's also completely shameless, which is the whole point of eurodance. These records weren't trying to be cool. They wanted you to have the best three and a half minutes of your week, and they used every trick going to get you there: piano stabs, rap verses, diva hooks and, when all else failed, a lift into a new key.\n\nWhen I make an edit, I sometimes add one where the original didn't have it. Purists hate it. The floor never does.\n\nCome to Eurodance Prom in January and I'll prove it.",
    imageUrl: scene("eurodance-act"),
    author: "kikiferro",
    createdAt: "2026-11-17T17:00:00Z",
  },
  {
    title: "Five Eurodance Records That Still Fill a Floor",
    subtitle: "Thirty years on, the choruses still win",
    content:
      "Eurodance never really went away. It just waited for the rest of us to stop pretending we were too cool for it. Here are five records I'd play at any party, and why they still work.\n\nSnap! — “Rhythm Is a Dancer” (1992). The German group's single spent six weeks at No. 1 in the UK and was the country's second best-selling single of 1992. That bassline is the blueprint.\n\nhttps://www.youtube.com/watch?v=JYIaWeVL1JM\n\n2 Unlimited — “No Limit” (1993). Two Belgian producers, Phil Wilde and Jean-Paul De Coster, and two Dutch vocalists, Ray Slijngaard and Anita Doth. Five weeks at No. 1 in the UK. Possibly the most efficient chorus ever written.\n\nhttps://www.youtube.com/watch?v=r6FVk2k4qsM\n\nHaddaway — “What Is Love” (1993). Haddaway was born in Trinidad and was based in Germany when it came out. The single peaked at No. 2 in the UK and was one of the ten best sellers of the year there. Thirty years on, it still empties the bar.\n\nhttps://www.youtube.com/watch?v=HEXWRTEbj1I\n\nAlice Deejay — “Better Off Alone” (1998). A Dutch project with Judith Pronk on vocals. It reached No. 2 in the UK in the summer of 1999. The riff does most of the work; the vocal finishes the job.\n\nhttps://www.youtube.com/watch?v=Lgs9QUtWc3M\n\nEiffel 65 — “Blue (Da Ba Dee)” (1998). The Turin group went straight in at No. 1 in the UK in September 1999 and sold over a million copies there. You know every word. So does everyone else on the floor.\n\nhttps://www.youtube.com/watch?v=68ugkg9RePc\n\nAll five, and plenty more, are coming to Eurodance Prom in January.",
    imageUrl: scene("dancefloor-crowd"),
    author: "kikiferro",
    createdAt: "2026-12-07T17:00:00Z",
  },
  {
    title: "THE KOLLECTIVE Radio, So Far",
    subtitle: "Eurodance, hard house, garage and hypertechno, one guest mix at a time",
    content:
      "THE KOLLECTIVE Radio started with a simple idea: one DJ, one mix, one sound we love. Eleven episodes in, it's the best map of what this crew actually plays.\n\nIt began with eurodance. Episode 001 was my own eurodance mix, and CØB followed with another on 002. Those two set the tone: big choruses, piano stabs, and records most people haven't heard on a proper sound system in years.\n\nThen the range opened up. Hayden brought hard house on 003, WILLY XO went to garage house on 005, and AR$ALAAN took 007 into eurotrance. I came back on 006 with more eurodance, and on 008 with a mix that runs eurodance into hard house.\n\nThe last three went harder still. INNSANE's hypertechno mix on 009, Callum Brown's hard house on 010 and SØLIDEK's hardgroove on 011 are the fastest, loudest stretch of the show so far.\n\nThe mixes are all on the Radio page, free, start to finish. Put one on before you go out, and tell us which sound you want more of.",
    imageUrl: scene("radio-booth"),
    author: "suima",
    createdAt: "2026-12-08T17:00:00Z",
  },
  // Features on real artists, clubs and sets. Every fact checked December 2026.
  {
    title: "Why Daft Punk Still Matters More Than Ever",
    subtitle: "Five years after Epilogue, their influence only grows",
    content:
      "On 22 February 2021, Daft Punk posted a video called Epilogue. It was a scene from their 2006 film Electroma, and it ended on a title card reading 1993–2021. No press release, no interview. That was the end.\n\nBut the era they defined never ended. It became the foundation for almost everything that followed.\n\nThomas Bangalter and Guy-Manuel de Homem-Christo formed Daft Punk in Paris in 1993. Homework came out in January 1997. Discovery came out on 12 March 2001, which means it turned twenty-five this spring, and it still sounds like it was made yesterday.\n\nhttps://www.youtube.com/watch?v=FGBhQbmPwH8\n\nThen the pyramid. On 29 April 2006 they played Coachella's Sahara Tent from inside a huge LED-fronted pyramid, and the tour that followed, Alive 2006/2007, changed what an electronic live show could look like. The live album Alive 2007 won two Grammys.\n\nhttps://www.youtube.com/watch?v=x84m3YyO2oU\n\nRandom Access Memories, in 2013, won five Grammys, including Album of the Year, and “Get Lucky” gave them their first UK No. 1.\n\nI play hard house, which is about as far from Random Access Memories as dance music gets. But every time a filtered disco loop comes through a big system, they're right there. We may never see the helmets again. We don't need to.",
    imageUrl: scene("daft-punk"),
    author: "ozziequill",
    createdAt: "2026-07-28T16:00:00Z",
  },
  {
    title: "Justice Is Back and They Brought the Entire Cross",
    subtitle: "The French duo's live show is still unmatched, even if the amps were never plugged in",
    content:
      "There's a reason people talk about Justice's live show the way they do. Gaspard Augé and Xavier de Rosnay, two Parisians on Ed Banger Records, turned a French touch duo into one of the biggest live acts in dance music.\n\nTheir debut album, †, better known as Cross, came out in June 2007 and went to No. 1 on the UK Dance Albums chart. A year earlier, “We Are Your Friends”, their version of Simian's “Never Be Alone”, won Best Video at the MTV Europe Music Awards.\n\nThen the stage show. A glowing cross in the middle, flanked by walls of Marshall stacks. Here's the best part: on the A Cross the Universe tour, those Marshall cabinets were props. Pure theatre, and it worked.\n\nThe Grammys caught up. Justice have won three: for their remix of MGMT's “Electric Feel” in 2009, for Woman Worldwide in 2019, and in 2025 for “Neverender” with Tame Impala, from their 2024 album Hyperdrama.\n\nHere they are at Coachella in 2024, running “One Night/All Night” into “D.A.N.C.E.”.\n\nhttps://www.youtube.com/watch?v=ECQDiHBfCY8\n\nJustice live isn't a concert. It's an event.",
    imageUrl: scene("justice"),
    author: "junipercash",
    createdAt: "2026-08-11T16:00:00Z",
  },
  {
    title: "Sara Landry, the High Priestess of Hard Techno",
    subtitle: "From a mau5trap EP to one of the most-watched Boiler Rooms ever",
    content:
      "If you've wondered how hard techno ended up on main stages, a lot of the answer is Sara Landry.\n\nLandry was born in Sausalito, California, grew up in Boulder and Austin, and has been based in Amsterdam since 2022. Her first EP, Wait, came out on mau5trap in 2019. In July 2021 she launched her own label, Hekate, named after the Greek goddess of witchcraft, and in 2024 she released her debut album, Spiritual Driveby, on it.\n\nThe nickname, the High Priestess of Hard Techno, stuck because the sets earn it: dark, fast and relentless, with real drama in how they're built.\n\nHer Boiler Room debut, at Teletech Festival in 2023, was the third most-streamed Boiler Room set of that year. It has since passed twelve million views.\n\nhttps://www.youtube.com/watch?v=EIQlDpgAY5Y\n\nIn March 2026 she went back to back with Amelie Lens at Ultra Miami, and DJ Mag's Top 100 DJs poll has her at No. 64 this year.\n\nHard techno at warehouse volume is my whole thing, so I'm not neutral here. But watch the first ten minutes of that set and tell me she isn't the real thing.",
    imageUrl: scene("sara-landry"),
    author: "velvetquarry",
    createdAt: "2026-09-08T16:00:00Z",
  },
  {
    title: "Marlon Hoffstadt and the Rise of DJ Daddy Trance",
    subtitle: "How a Berlin house DJ turned a friend's nickname into a main-stage act",
    content:
      "It's hard to look at a festival line-up right now without seeing Marlon Hoffstadt's name, or his other one.\n\nHoffstadt was born and raised in Berlin and still lives there. DJ Daddy Trance, the alias, grew out of nicknames his friends gave him, MALUGI's in particular. The two of them also started the Club Heart Broken parties together.\n\nThe alias went viral with “Day 'n' Night” in 2022, and “It's That Time” in 2023 is the record that made his name. In 2025 he signed to Capitol Records and played his first ever US show, on the main stage at EDC Las Vegas. His album Das Ist Daddy followed on Capitol in 2026, and DJ Mag's Top 100 DJs poll put him at No. 97 this year.\n\nAs a trance DJ, I love what he's doing. He plays the big hands-up moments without a trace of irony, then pulls them straight back into a club groove. His Boiler Room in Melbourne is the one to watch.\n\nhttps://www.youtube.com/watch?v=RPaZvCNd6P4\n\nRemember the name. Both of them.",
    imageUrl: scene("loft-party"),
    author: "mirafen",
    createdAt: "2026-09-29T16:00:00Z",
  },
  {
    title: "KETTAMA: From Galway to the Biggest Stages in the World",
    subtitle: "The Irish producer whose sets sound like the best night of your life",
    content:
      "KETTAMA is Evan Campbell, and he's from Galway, on Ireland's west coast. If you've been near a dancefloor in the last two years, you've heard what came out of there.\n\nHis breakthrough was “B O D Y” in 2018, a record that took off once Mall Grab and Annie Mac started playing it. He and Shampain went on to start G-Town Records, named for their home city.\n\nThen everything sped up. In 2024 he made his debuts at Glastonbury, Coachella and Boomtown. In 2025 he landed a dance residency on BBC Radio 1 and made the cover of Mixmag, under the headline “The DJ of the moment”. His debut album, Archangel, came out that October on Mall Grab's Steel City Dance Discs and went in at No. 6 on the Irish Albums Chart.\n\nWhat makes the sets special is the energy: house, breaks and harder stuff, mixed with a looseness that makes a big room feel like a house party. His 2025 Boiler Room in London is the best place to see it.\n\nhttps://www.youtube.com/watch?v=JUDUC87VuPU\n\nAnd for the big-stage version, here he is at Coachella this year.\n\nhttps://www.youtube.com/watch?v=t0TZhkzDMAI\n\nGalway's finest export since the Claddagh ring.",
    imageUrl: scene("warehouse-rave"),
    author: "sodalung",
    createdAt: "2026-10-13T16:00:00Z",
  },
  {
    title: "DJ Heartstring and the Art of Making a Room Cry on the Dancefloor",
    subtitle: "Euphoria, heartbreak and four-on-the-floor from Berlin",
    content:
      "DJ Heartstring don't just play records. They build emotional arcs, and a set from them feels less like a DJ performance and more like a guided tour of every feeling you've been avoiding all week.\n\nDJ Heartstring is a duo: Jonas Hellberg and Leo Brede, based in Berlin. Their sound sits where trance, house and big vocal hooks meet. It shouldn't work. It works perfectly.\n\nThey put out their debut EP, Destiny of the Moment, in 2021 on Union Trance Mission. By 2023 BBC Radio 1 had named them among its Future Dance Stars, and Polydor released Why Can't We Live Forever? that October. Mixmag later put them on its cover as “the cupids of clubland”.\n\nTheir Boiler Room debut came at AVA Festival in Belfast in June 2023, and it's the set I send people when they ask what the fuss is about. It has passed a million views on Boiler Room's channel.\n\nhttps://www.youtube.com/watch?v=9w5ja7eJDo0\n\nIn an era when DJs compete to play the hardest, fastest, most abrasive sets, choosing sincerity is radical. Go and see them, and bring tissues.",
    imageUrl: scene("watergate"),
    author: "kikiferro",
    createdAt: "2026-10-27T16:00:00Z",
  },
  {
    title: "SWIM Is the DJ You Should Have Been Listening to Yesterday",
    subtitle: "The Melbourne-born producer who went from a hometown Boiler Room to the Sydney Opera House",
    content:
      "Every so often a set sends you straight to the artist's whole catalogue. For me, that was SWIM's Boiler Room in Melbourne.\n\nSWIM was born in Melbourne and is now based in London, making house and techno that leans melodic without going soft: rolling drums, long builds, and the kind of chords that make a warehouse feel bigger than it is.\n\nThe Boiler Room debut came in 2023, on home turf in Melbourne, and SWIM used it to play music nobody had heard yet. Start there.\n\nhttps://www.youtube.com/watch?v=agKjVskkyvo\n\nThe records back it up. SWIM's debut album, In Circles, came out in 2024 and went to No. 1 on the ARIA Australian Dance Albums chart. A second album, Dear Friend, followed in 2025.\n\nThen came something most club producers never try: an orchestral show at the Sydney Opera House. The film is on SWIM's channel, and it's worth the hour and a half.\n\nIf you only know SWIM from one track on someone else's playlist, fix that this weekend.",
    imageUrl: scene("dj-crowd-view"),
    author: "junipercash",
    createdAt: "2026-11-10T17:00:00Z",
  },
  {
    title: "Festival Sets Worth a Full Watch",
    subtitle: "Awakenings, Dekmantel, Coachella and more, start to finish",
    content:
      "Festival streams used to be highlight reels. Now most of the big ones put full sets online, filmed properly, for free. These are the ones our group chat keeps sharing.\n\nSara Landry at Awakenings, 2025. Awakenings began as a party in the Gashouder at Amsterdam's Westergasfabriek on 30 March 1997. Its summer festival moved to Beekse Bergen, near Hilvarenbeek, in 2022, and this July a record 119,000 people went. This set shows why hard techno owns that crowd.\n\nhttps://www.youtube.com/watch?v=b-PupDxC-ik\n\nJob Jobse and Palms Trax at Dekmantel, 2026. Dekmantel started as parties run by two friends from The Hague and became a festival in the Amsterdamse Bos in 2013. Three hours at The Loop, house and disco at their most generous.\n\nhttps://www.youtube.com/watch?v=dkq8Q4Yn34s\n\nKETTAMA at Coachella, 2026. An hour and a quarter of the Galway producer on the Yuma stage. Soda wrote about why we love him.\n\nhttps://www.youtube.com/watch?v=t0TZhkzDMAI\n\nMarlon Hoffstadt at Tomorrowland, 2024. Two hours on the CORE stage, as hands-up as it gets.\n\nhttps://www.youtube.com/watch?v=eRJ5Msj2XkI\n\nInterplanetary Criminal at Paradise City, 2026. Closing the Forest Stage with two hours of garage and house.\n\nhttps://www.youtube.com/watch?v=rseeyi0pFq8\n\nOne more for the list: AVA Festival in Belfast, where Boiler Room filmed both DJ Heartstring and KETTAMA in 2023. Kiki wrote up the Heartstring set.\n\nAnd if you're planning a trip: Movement has filled Hart Plaza in Detroit on Memorial Day weekend since 2000, and Time Warp has been in Mannheim since 1995. Both are on our list for next year.",
    imageUrl: scene("festival-crowd-2"),
    author: "mirafen",
    createdAt: "2026-11-24T17:00:00Z",
  },
  {
    title: "The Boiler Room Sets We Keep Rewatching",
    subtitle: "From a webcam in London to more than 8,000 sets in over 200 cities",
    content:
      "Boiler Room started in London in March 2010. Blaise Bellville asked Thristian Richards to livestream a mix for Platform, his online magazine, and that first session turned into a weekly show with local DJs. Boiler Room's own short version of the story: a webcam taped to a wall.\n\nThe format never really changed. A DJ, a camera, and the crowd packed in around the booth, close enough to touch the mixer. It has filmed more than 8,000 sets in over 200 cities since. The ticketing company DICE bought it in 2021 and sold it to the festival group Superstruct in January 2025.\n\nThe archive is enormous, so here's where to start: the three most-watched sets on the channel, then three of our favourites.\n\nSolomun in Tulum, 2015. The most-watched set on Boiler Room's YouTube channel, at more than 78 million views.\n\nhttps://www.youtube.com/watch?v=bk6Xst6euQk\n\nCarl Cox at an Ibiza villa, 2013. Second on the channel, and the most Carl Cox thing ever filmed.\n\nhttps://www.youtube.com/watch?v=vy-k0FopsmY\n\nFred again.. in London, 2022. Third on the channel, and the set a lot of our friends point to as their way in.\n\nhttps://www.youtube.com/watch?v=c0-hvjV2A5Y\n\nRichie Hawtin in Amsterdam, 2012. Techno as engineering.\n\nhttps://www.youtube.com/watch?v=sui24hHDZDI\n\nDJ EZ for Red Bull Music Academy in London, 2012. The most-watched UK garage set on the channel, and a masterclass in cutting.\n\nhttps://www.youtube.com/watch?v=qQaEWVYuyXU\n\nFunk Tribu in Ghent, 2024. Hard, fast and euphoric: the sound half this crew plays.\n\nhttps://www.youtube.com/watch?v=cmUov7X5Pjc\n\nOur favourite Boiler Room moment isn't one you can watch in a sitting. In February 2016, DJ EZ played for twenty-four hours straight on the stream, for Cancer Research UK. Dot wrote that one up.\n\nPut a set on before you go out. Then go out.",
    imageUrl: scene("tresor"),
    author: "lowtidelenny",
    createdAt: "2026-12-03T17:00:00Z",
  },
  {
    title: "The Clubs Worth Flying For",
    subtitle: "Berlin, London, Ibiza, Tbilisi, Tokyo: the rooms every dance music fan should stand in once",
    content:
      "New York has the best dancefloors in the world, and I will die on that hill. But there are rooms elsewhere that all of us should stand in at least once. Here's my list, every one of them open as I write this.\n\nBerghain, Berlin. In Friedrichshain, near the Kreuzberg border, which is where the name comes from. The building is a power plant from 1953; Panorama Bar opened upstairs in October 2004 and Berghain below it that December. They sticker over your phone camera at the door, so photos from inside are rare. In 2016 a German court ruled it a cultural institution. It is.\n\n/images/scenes/berghain.jpg\n\nTresor, Berlin. Opened in March 1991 in the vaults of an old department store near Potsdamer Platz, with a label of the same name that put out Juan Atkins, Robert Hood and Drexciya. It closed in 2005 and reopened in 2007 inside a decommissioned power plant on Köpenicker Straße. It turned 35 this year.\n\n/images/scenes/tresor.jpg\n\nFabric, London. Opposite Smithfield meat market in Farringdon, in the old Metropolitan Cold Stores, since October 1999. Room One's floor is fitted with 400 bass transducers, so you feel the kick through your feet. Islington Council took away its licence in September 2016; it reopened in January 2017 under stricter rules.\n\n/images/scenes/fabric.jpg\n\nMinistry of Sound, London. A disused bus garage in Elephant & Castle, opened in September 1991 and modelled on New York's Paradise Garage. The main room is The Box. It turned 35 this year too.\n\n/images/scenes/ministry-of-sound.jpg\n\nAmnesia, Ibiza. A farmhouse near San Rafael that became a club in 1976. DJ Alfredo shaped the Balearic sound there in the eighties, and 2026 was its 50th season.\n\n/images/scenes/amnesia.jpg\n\nDC-10, Ibiza. Right beside the airport runway, so planes come in low over the terrace. Circoloco started there in 1999 as a free Monday-morning after-party, and it still runs on Mondays every summer.\n\n/images/scenes/dc10.jpg\n\nPacha, Ibiza. Open since June 1973 at Ses Feixes, facing Ibiza Town, with the twin cherries since the early eighties. Its owners now run Pacha New York in the old Brooklyn Mirage, so you can get a taste without the flight.\n\n/images/scenes/pacha.jpg\n\nBassiani, Tbilisi. Under the Dinamo Arena, Georgia's biggest stadium, with the main floor in a drained swimming pool. When police raided it in May 2018 and arrested the owners, it set off mass protests in the streets.\n\nWomb, Tokyo. Four floors in Shibuya since 2000. It turned 25 last year.\n\n/images/scenes/womb.jpg\n\nRobert Johnson, Offenbach. A small room just outside Frankfurt with a terrace over the river Main, and a house label, Live At Robert Johnson, to match.\n\nAnd the ones you can't fly to anymore. Printworks in London held its last event on 1 May 2023; the latest plan is to reopen in 2029. De School in Amsterdam closed in January 2024 after a 66-hour finale. Watergate in Berlin closed with a New Year's run into 2025. The Haçienda in Manchester closed in 1997, and the Paradise Garage at 84 King Street, where Larry Levan played and where garage got its name, closed in 1987.\n\n/images/scenes/watergate.jpg\n\nGo while they're open.",
    imageUrl: scene("amnesia"),
    author: "velvetquarry",
    createdAt: "2026-12-10T17:00:00Z",
  },
];

// Dates are in UTC; the site shows them in New York time (UTC-5 in winter,
// UTC-4 in summer), so 2027-01-17T03:00:00Z is 10PM on Saturday, January 16.
export const events: NewEvent[] = [
  {
    title: "THE KOLLECTIVE presents: Kiki Ferro — Eurodance Prom",
    description:
      "Piano stabs, diva hooks, and every key change you forgot you loved. Dress like it's 1996. Prom royalty crowned at 2AM.",
    imageUrl: scene("loft-party"),
    artist: "kikiferro",
    date: "2027-01-17T03:00:00Z",
    venue: "Loft, Ridgewood",
  },
  {
    title: "THE KOLLECTIVE x Ozzie Quill: Hard House Hangover",
    description:
      "Pumping basslines and hoover stabs at 150 BPM. Valentine's weekend, for people who'd rather be on a dancefloor than at dinner.",
    imageUrl: scene("warehouse-rave"),
    artist: "ozziequill",
    date: "2027-02-14T04:00:00Z",
    venue: "Warehouse, East Williamsburg",
  },
  {
    title: "THE KOLLECTIVE presents: Lowtide Lenny b2b Dot Marlowe — Two-Step Spring",
    description:
      "UK garage, speed garage, and R&B flips, back to back till close. Small room, big bass.",
    imageUrl: scene("basement-party"),
    artist: "lowtidelenny",
    date: "2027-03-21T02:00:00Z",
    venue: "Basement bar, Lower East Side",
  },
  {
    title: "THE KOLLECTIVE x VELVET QUARRY: Six Hours",
    description:
      "One DJ, six hours, hard techno at warehouse volume. Address sent the day before. Earplugs at the door.",
    imageUrl: scene("techno-club-dark"),
    artist: "velvetquarry",
    date: "2027-04-18T03:00:00Z",
    venue: "Warehouse, Bushwick",
  },
  {
    title: "THE KOLLECTIVE presents: Juniper Cash — Sunrise Session",
    description:
      "Warm house and disco edits from 11PM until the sun came up over Manhattan. Three hundred people, one tambourine, nobody went home early.",
    imageUrl: scene("rooftop-party"),
    artist: "junipercash",
    date: "2026-06-14T03:00:00Z",
    venue: "Rooftop, Greenpoint",
  },
  {
    title: "THE KOLLECTIVE x Mira Fen: Hands Up",
    description:
      "A sold-out loft, a broken AC, and every hand in the air for every trance breakdown. Mira closed on a 1999 anthem and nobody wanted the lights on.",
    imageUrl: scene("trance-crowd"),
    artist: "mirafen",
    date: "2026-08-09T02:00:00Z",
    venue: "Loft, Ridgewood",
  },
  {
    title: "THE KOLLECTIVE presents: SODA LUNG — Bounce Theory",
    description:
      "SODA LUNG's first headline night: four hours of bouncy hard house and acid. The floor was still moving at 4AM.",
    imageUrl: scene("dj-crowd-view"),
    artist: "sodalung",
    date: "2026-10-11T03:00:00Z",
    venue: "Warehouse, East Williamsburg",
  },
  {
    title: "THE KOLLECTIVE x Dot Marlowe: Garage Halloween",
    description:
      "Two-step, speed garage, and a basement that turned into a sauna. Best costume went to a guy dressed as a CDJ.",
    imageUrl: scene("costume-party"),
    artist: "dotmarlowe",
    date: "2026-11-01T02:00:00Z",
    venue: "Basement bar, Lower East Side",
  },
];
