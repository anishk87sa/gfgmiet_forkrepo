import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { backendConfigured } from "@/lib/config";
export async function serverClient() {
  if (!backendConfigured()) return null;
  const jar = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookieOptions: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
      },
      cookies: {
        getAll: () => jar.getAll(),
        setAll(values) {
          try {
            for (const { name, value, options } of values)
              jar.set(name, value, options);
          } catch {
            /* Server component refresh is handled by the auth route/proxy. */
          }
        },
      },
    },
  );
}
