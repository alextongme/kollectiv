// A stand-in for the Prisma client, so no test opens a database connection.
// lib/prisma.ts reuses globalThis.prisma when it is already set, so this file
// must be imported before any app code.

type Call = { model: string; method: string; args: any };

export const calls: Call[] = [];
const results = new Map<string, unknown>();

/**
 * Set what a query returns, for example returns("artist.findUnique", row).
 * Give it an Error and the query throws it instead.
 */
export function returns(query: string, value: unknown) {
  results.set(query, value);
}

export function reset() {
  calls.length = 0;
  results.clear();
}

function model(name: string) {
  return new Proxy(
    {},
    {
      get: (_target, method) => async (args: unknown) => {
        calls.push({ model: name, method: String(method), args });
        const result = results.get(`${name}.${String(method)}`) ?? null;
        if (result instanceof Error) throw result;
        return result;
      },
    }
  );
}

(globalThis as any).prisma = {
  artist: model("artist"),
  blogPost: model("blogPost"),
  event: model("event"),
};
