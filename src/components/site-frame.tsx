"use client";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { QuickNavigation } from "./quick-navigation";
import { MotionProvider } from "./motion";
import { PublicMemberProvider } from "./account-actions";
export function PublicSiteFrame({ children }: { children: React.ReactNode }) {
  return <PublicMemberProvider><SiteHeader />{children}<SiteFooter /></PublicMemberProvider>;
}
export function SiteFrame({ children }: { children: React.ReactNode }) {
  const path = usePathname(),
    pageOwnsFrame = [
      "/dashboard",
      "/profile",
      "/settings",
      "/admin",
      "/learning",
      "/leaderboard",
      "/preview/workspace",
    ].some((root) => path === root || path.startsWith(root + "/"));
  return (
    <MotionProvider>
      <QuickNavigation />
      {pageOwnsFrame ? children : <PublicSiteFrame>{children}</PublicSiteFrame>}
    </MotionProvider>
  );
}
