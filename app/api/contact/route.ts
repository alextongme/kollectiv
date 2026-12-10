import { NextResponse } from "next/server";

// This is a portfolio demo with no mailbox behind it. The route says so and
// does not read, log or keep what was sent.
export async function POST() {
  return NextResponse.json(
    { error: "This is a portfolio demo, so messages are not sent." },
    { status: 501 }
  );
}
