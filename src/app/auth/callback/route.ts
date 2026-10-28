import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/config";
import { safeReturnPath } from "@/lib/auth/domain";
import { serverClient } from "@/lib/supabase/server";
import { admitMember } from "@/lib/auth/member";
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (code && !url.searchParams.has("error")) {
    const client = await serverClient();
    if (client) {
      const { error } = await client.auth.exchangeCodeForSession(code);
      if (!error) {
        try {
          await admitMember();
          return NextResponse.redirect(
            new URL(safeReturnPath(url.searchParams.get("next")), siteUrl()),
            {headers:{"Cache-Control":"private, no-store"}},
          );
        } catch {
          await client.auth.signOut();
        }
      }
    }
  }
  return NextResponse.redirect(
    new URL(`/sign-in?error=verification&next=${encodeURIComponent(safeReturnPath(url.searchParams.get("next")))}`, siteUrl()),
    {headers:{"Cache-Control":"private, no-store"}},
  );
}
