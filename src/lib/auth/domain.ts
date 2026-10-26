export function isMietEmail(email: string): boolean {
  return /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@miet\.ac\.in$/i.test(email.trim());
}
export function safeReturnPath(value: string | null): string {
  return value && ["/dashboard", "/profile", "/learning", "/settings", "/admin"].includes(value)
    ? value
    : "/dashboard";
}
export function canonicalUsername(value: string): string {
  let name = value.trim();
  if (name.startsWith("https://")) {
    const url = new URL(name);
    if (url.hostname !== "www.geeksforgeeks.org" || url.search || url.hash)
      throw new Error("Use your GFG username or profile URL.");
    name = url.pathname.match(/^\/profile\/([a-zA-Z0-9_-]+)\/?$/)?.[1] || "";
  }
  if (!/^[a-zA-Z0-9_-]{2,50}$/.test(name))
    throw new Error(
      "Use a valid GFG username (2–50 letters, numbers, underscores or hyphens).",
    );
  return name.toLowerCase();
}
