import { NextResponse } from "next/server";
import { serverClient } from "@/lib/supabase/server";
import { requireOrigin } from "@/lib/auth/mutation";
import { siteUrl } from "@/lib/config";
export async function POST(request: Request) {
  try {
    requireOrigin(request);
  } catch {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  }
  const client = await serverClient();
  if (client) await client.auth.signOut();
  return NextResponse.redirect(new URL("/", siteUrl()), 303);
}
