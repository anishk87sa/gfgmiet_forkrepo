import { isMietEmail } from "./domain";
type Identity = {
  email?: string;
  email_confirmed_at?: string;
  app_metadata?: { provider?: string };
  identities?: { provider?: string }[];
};
export function admittedIdentity(user: Identity, adminEmail?: string): boolean {
  const email = (user.email || "").trim().toLowerCase();
  return (
    (isMietEmail(email) ||
      (!!adminEmail && email === adminEmail.trim().toLowerCase())) &&
    !!user.email_confirmed_at &&
    user.app_metadata?.provider === "google" &&
    !!user.identities?.some((i) => i.provider === "google")
  );
}
export function validMutationOrigin(
  origin: string | null,
  site: string,
): boolean {
  try {
    return !!origin && new URL(origin).origin === new URL(site).origin;
  } catch {
    return false;
  }
}
