import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/config";
import { safeReturnPath } from "@/lib/auth/domain";
import { serverClient } from "@/lib/supabase/server";
import { admitMember } from "@/lib/auth/member";
import { assertAuthServiceAvailable, MembershipUnavailableError } from "@/lib/auth/errors";
export async function GET(request: Request) {
  const url = new URL(request.url);
  const retry = (error: "verification" | "unavailable") => {
    const target = new URL("/sign-in", siteUrl());
    target.searchParams.set("error", error);
    target.searchParams.set("next", safeReturnPath(url.searchParams.get("next")));
    return NextResponse.redirect(target, {headers:{"Cache-Control":"private, no-store"}});
  };
  const code = url.searchParams.get("code");
  if (code && !url.searchParams.has("error")) {
    const client = await serverClient();
    if (client) {
      let exchange;
      try {
        exchange = await client.auth.exchangeCodeForSession(code);
        assertAuthServiceAvailable(exchange.error);
      } catch {
        return retry("unavailable");
      }
      const { error } = exchange;
      if (!error) {
        try {
          await admitMember();
          return NextResponse.redirect(
            new URL(safeReturnPath(url.searchParams.get("next")), siteUrl()),
            {headers:{"Cache-Control":"private, no-store"}},
          );
        } catch (cause) {
          if (cause instanceof MembershipUnavailableError) return retry("unavailable");
          await client.auth.signOut();
        }
      }
    }
  }
  return retry("verification");
}
