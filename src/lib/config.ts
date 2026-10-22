export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3100";
}
export function backendConfigured() {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
}
export function authReady() {
  return backendConfigured() && process.env.AUTH_READY === "true";
}
