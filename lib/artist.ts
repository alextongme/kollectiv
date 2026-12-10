/** An artist's real name, or "" when it is missing or just repeats the username. */
export function realName(artist: { username: string; firstName: string | null; lastName: string | null }) {
  const name = [artist.firstName, artist.lastName].filter(Boolean).join(" ");
  return name.toLowerCase() === artist.username.toLowerCase() ? "" : name;
}
