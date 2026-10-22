import { NextResponse } from "next/server";
import { serverClient } from "@/lib/supabase/server";
import { authReady, siteUrl } from "@/lib/config";
export async function GET() {
  if (!authReady())
    return NextResponse.redirect(new URL("/sign-in?error=setup", siteUrl()));
  const client = await serverClient();
  const { data, error } = await client!.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${siteUrl()}/auth/callback`,
      queryParams: { hd: "miet.ac.in", prompt: "select_account" },
    },
  });
  if (error || !data.url)
    return NextResponse.redirect(new URL("/sign-in?error=provider", siteUrl()));
  return NextResponse.redirect(data.url);
}
