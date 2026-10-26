"use client";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { MotionProvider } from "./motion";
export function SiteFrame({ children }: { children: React.ReactNode }) {
  const path = usePathname(),
    workspace = [
      "/dashboard",
      "/profile",
      "/settings",
      "/admin",
      "/learning",
      "/preview/workspace",
    ].some((root) => path === root || path.startsWith(root + "/"));
  return (
    <MotionProvider>
      {!workspace && <SiteHeader />}
      {children}
      {!workspace && <SiteFooter />}
    </MotionProvider>
  );
}
