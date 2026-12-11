// The Watch shelf on the home page: full sets we keep going back to. Every one
// is the official upload by Boiler Room, the festival or the artist, and was
// checked to allow embedding (December 2026). `id` is the YouTube video id.
export type DjSet = {
  id: string;
  artist: string;
  where: string;
  year: number;
  tags: string[];
};

export const sets: DjSet[] = [
  { id: "9w5ja7eJDo0", artist: "DJ Heartstring", where: "Boiler Room x AVA Festival", year: 2023, tags: ["Trance", "House"] },
  { id: "JUDUC87VuPU", artist: "KETTAMA", where: "Boiler Room: London", year: 2025, tags: ["House", "Breaks"] },
  { id: "agKjVskkyvo", artist: "SWIM", where: "Boiler Room: Melbourne", year: 2023, tags: ["House", "Techno"] },
  { id: "EIQlDpgAY5Y", artist: "Sara Landry", where: "Boiler Room x Teletech Festival", year: 2023, tags: ["Hard techno"] },
  { id: "RPaZvCNd6P4", artist: "Marlon Hoffstadt", where: "Boiler Room: Melbourne", year: 2023, tags: ["House", "Trance"] },
  { id: "qQaEWVYuyXU", artist: "DJ EZ", where: "Boiler Room x Red Bull Music Academy, London", year: 2012, tags: ["UK garage"] },
  { id: "t0TZhkzDMAI", artist: "KETTAMA", where: "Coachella, Yuma stage", year: 2026, tags: ["Hard house"] },
  { id: "b-PupDxC-ik", artist: "Sara Landry", where: "Awakenings", year: 2025, tags: ["Hard techno"] },
  { id: "rseeyi0pFq8", artist: "Interplanetary Criminal", where: "Paradise City Festival", year: 2026, tags: ["UK garage", "House"] },
  { id: "c0-hvjV2A5Y", artist: "Fred again..", where: "Boiler Room: London", year: 2022, tags: ["House"] },
  { id: "dkq8Q4Yn34s", artist: "Job Jobse & Palms Trax", where: "Dekmantel, The Loop", year: 2026, tags: ["House", "Disco"] },
];
