# THE KOLLECTIVE

[![CI](https://github.com/alextongme/kollectiv/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/alextongme/kollectiv/actions/workflows/ci.yml)

A home for a collective of NYC DJs and producers: a shared music blog fed by every artist's own posts, artist pages, upcoming events and a radio mix series.

**Live demo: [alextong.me/kollective](https://alextong.me/kollective?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=description)**

![THE KOLLECTIVE home page: the wordmark over the Boiler Room clip that loops behind every page](./docs/home.jpg)

Click **Log in**, then **Try demo**, to sign in as the demo artist (Mike Demo) and write, edit or delete posts. Each visitor gets a private copy of the demo account: what you write, edit or delete is seen only by you, and it is cleared after 24 hours. Everyone else sees the original sample data.

## What it does

- **Blog.** Every artist's posts feed one site-wide blog. A YouTube link or a photo link on a line of its own becomes a player or a captioned photo in the post.
- **Home.** The collective's wordmark over a silent loop from a Boiler Room set behind every page, then rows of upcoming events and full DJ sets to watch, then the latest posts.
- **Artists.** A page for each member of the crew, with their bio, their posts and their events.
- **Events.** What the collective has coming up around New York.
- **Radio.** The mix series, playable from SoundCloud or YouTube.
- **Artist accounts.** Artists sign in to write, edit and delete their own posts and edit their profile.

<p>
  <img src="./docs/artists.jpg" width="49%" alt="The Artists page: a grid of crew members' photos under the heading Artists" />
  <img src="./docs/events.jpg" width="49%" alt="The Events page: upcoming parties and shows across New York City" />
</p>

## Concept

For some time now, I've been wanting to start a musical collective/brand of NYC DJs/Music Producers with a common interest in sharing their work and throwing recurring events in the NYC area. Just great music, a thriving community, and the chance for local artists to share their work/gigs with local music lovers desperate to find new music. In addition to sharing their work/gigs, I also wanted to allow each artist to have their own personal blog which would feed into a larger blog for the entire website which could be about almost anything but primarily focus on music, whether they be album reviews, artist recommendations, reviews of the vast collection of venues in NYC, djing tips, production tips, anything related to music!!!

## How it works

The demo is public, so nobody ever signs in to a seed account. Signing in as Mike Demo copies that artist and their posts into a new sandbox: a row with a random `sandbox` id. Seed rows have `sandbox = NULL` and are never written to. Every query that lists artists or posts goes through one helper in [`lib/sandbox.ts`](./lib/sandbox.ts) that returns a Prisma `where` clause: the seed rows, plus the visitor's own sandbox in place of the artist it copied. So one visitor's edits never reach anyone else, and nobody sees the same artist twice. Each new sign-in deletes sandboxes older than 24 hours first, and deleting an artist cascades to their posts.

## Design

The site looks like a riso-printed flyer: black ink on off-white paper, plus a set of RISO's own ink colors, one per section, so the color tells you where you are.

| Section | Ink |
|---|---|
| Blog, and every button | Fluorescent Pink `#FF3EA5` |
| Events | Yellow `#FFE800` |
| Artists | Aqua `#5EC8E5` |
| Radio | Fluorescent Green `#44D62C` |
| Contact | Orange `#FF6C2F` |
| About | Violet `#9D7AD2` |

Big titles carry their section's ink printed slightly off register, like a two-color print. Artist names are aqua and event dates are yellow wherever they appear. The inks are defined in [`app/globals.css`](./app/globals.css).

## Run it locally

Set two environment variables first: `DATABASE_URL` (a PostgreSQL connection string) and `NEXTAUTH_SECRET` (any long random string).

```bash
git clone https://github.com/alextongme/kollectiv.git && cd kollectiv
npm install && npm run db:push && npm run db:seed
npm run dev
```

Then open http://localhost:3000. `db:push` creates the tables and `db:seed` empties them, then loads the demo account, the crew, their posts and their events. `npx tsx prisma/seed-more.ts` on its own adds anything missing from the crew, posts and events without touching what is there.

## Photos and videos

The crew is fictional; the clubs, parties, records and artists they write about are real, and every fact about them was checked against published sources. Post and event photos are real nights from Wikimedia Commons, used under CC0, CC BY or CC BY-SA and credited on each post and at `/credits` ([`lib/photo-credits.ts`](./lib/photo-credits.ts)). Every set and music video is an embed of the official upload by Boiler Room, the festival or the artist. The one video hosted here is the background clip, a trimmed loop from DJ HEARTSTRING's set at Boiler Room Melbourne, credited to Boiler Room on the home page.

## Tests

`npm test` runs the test suite with Node's built-in test runner. It needs no database and no environment variables, because the Prisma client is replaced with a fake.

The tests cover login (the password check and what goes into the session token), that every route which needs a login answers 401 without one, that only a post's author can edit or delete it, and which fields the API routes read and write. CI runs the tests, a type check and a production build on every push and pull request.

`npm run test:integration` checks the demo sandbox against a real PostgreSQL database: that visitors never see each other's copies, that deleting a copy deletes its posts, and that copies older than a day are cleared. It writes to the database in `DATABASE_URL`, so point it at a throwaway one, pushed and seeded. CI runs it against a fresh Postgres container on every push.

## Built with

- Next.js 15 (App Router) and React 19
- TypeScript
- Prisma with PostgreSQL
- NextAuth (username and password, hashed with bcrypt)
- Tailwind CSS 4
- Hosted on Vercel

## Status

Live. This is version 2. The original was an Express and React 15 app on Heroku, built in December 2016; [REVAMP.md](./REVAMP.md) covers how it was migrated.

<details>
<summary>The original 2016 project plan, kept as written</summary>

#### User Story
On the main website, users will be able to view the website's blog content, events being thrown by the entire collektive, and links to artist profiles. On the second level within each artist profile, users will be able to view the artist's individual contributions to the larger blog, their own personal gigs that are unaffiliated/unrelated to the collektive, a short bio, and original tracks and mixes that the artist has chosen to share. Contact info will also be allowed here.

#### Artist Story
Artists will have a login, and will be able to post/modify the content that will make up the entire site. They will be able to have "admin" privileges to their section of the site, which will allow them to completely have CRUD functionality over their artist profile which will include their:
- blog posts
- music
- gig info

#### Wireframes
![wireframe](./media/wireframe.png "Wireframe")

#### ERD
![erd](./media/erd.png "ERD")

#### Project Time Frame Given: 12/6-12/15
##### 12/6-12/8
Awaiting approval.
Drawing up wireframes and thinking of UX design choices.
Brainstorming desired functionalities and easiest ways to accomplish them using known technologies. (Simplifying is key!)
Drawing out ERDs. 
##### 12/8-12/10
Setting up entire backend API which will hold artists logins and all of the the tables that will hold website's content.
Setting up models and controllers/routes to communicate with backend API. 
Have an entirely functional CRUD API for every single piece of data by the end of this block. 
##### 12/10-12/12
Starting React front-end skeleton and learning react-router for implementation.
Considering socket-io but leaning more towards seeing it as unnecessary for this website concept. 
Have a fully functional front-end, nav system working by this point. 
Starting main css design and staying consistent in design across ALL pages.
##### 12/12-12/14
Starting to connect front-end and back-end together, and making sure everything is working as planned. 
Working out any issues that might be interfering with website's functionality and/or user/artist story.
##### 12/14-12/15
Adding last minute CSS-touches and preparing presentation. 
Testing functionality across devices and screen sizes.
Checking media queries and ways to break the site with reloads, back loads, front loads, and fast recurring event listeners.

#### Key Challenges (and Proof of Concept)
- Time! ⏳ 
- Learning react-router
- Learning JSON Web Token implementation for artists.
- Good CSS design

#### Sources
- Scripts/Webpack = Jason Seminara for General Assembly
- Taken from General Assembly template for user auth project 2.
- Daniel Pease's JWT-BCrypt Tutorial
- https://github.com/balloob/react-sidebar

</details>

## License

[MIT](./LICENSE)

---

Built by [Alex Tong](https://alextong.me/?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=footer).
