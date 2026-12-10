// Checks on what the API accepts, so bad input gets a 400 or a 404 instead of
// reaching the database and coming back as a 500.

// The id columns are 32-bit integers in Postgres.
const MAX_ID = 2147483647;

/** A route id as a positive whole number, or null when it is anything else. */
export function parseId(raw: string): number | null {
  if (!/^[1-9][0-9]*$/.test(raw)) return null;
  const id = Number(raw);
  return id <= MAX_ID ? id : null;
}

/** The request's JSON body as an object, or null when it is not one. */
export async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return null;
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) return null;
  return body as Record<string, unknown>;
}

type Rule = { max: number; required?: boolean; imageUrl?: boolean };

/** True for an image address the pages can show: a site path or an http(s) URL. */
function isImageUrl(value: string): boolean {
  if (value.startsWith("/")) return true;
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Checks the text fields a write may carry. Each one must be text no longer
 * than its rule allows. A field that is not required may also be left out,
 * null or empty. Fields the rules do not name are ignored.
 *
 * Answers with the checked fields, or with the error to send back.
 */
export function checkText<Field extends string>(
  body: Record<string, unknown>,
  rules: Record<Field, Rule>
): { data: Record<Field, string | null | undefined> } | { error: string } {
  const data = {} as Record<Field, string | null | undefined>;

  for (const field in rules) {
    const rule = rules[field];
    const value = body[field];

    if (value === undefined || value === null) {
      if (rule.required) return { error: `${field} is required` };
      data[field] = value;
      continue;
    }
    if (typeof value !== "string") {
      return { error: `${field} must be text` };
    }
    if (rule.required && value.trim() === "") {
      return { error: `${field} is required` };
    }
    if (value.length > rule.max) {
      return { error: `${field} must be ${rule.max} characters or fewer` };
    }
    if (rule.imageUrl && value !== "" && !isImageUrl(value)) {
      return { error: `${field} must be a web address or a path on this site` };
    }
    data[field] = value;
  }

  return { data };
}

export const postRules = {
  title: { max: 200, required: true },
  subtitle: { max: 300 },
  content: { max: 20000, required: true },
  imageUrl: { max: 2000, imageUrl: true },
};

export const profileRules = {
  firstName: { max: 100 },
  lastName: { max: 100 },
  bio: { max: 2000 },
  email: { max: 254 },
  imageUrl: { max: 2000, imageUrl: true },
};
