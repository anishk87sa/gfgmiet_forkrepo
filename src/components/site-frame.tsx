"use client";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { QuickNavigation } from "./quick-navigation";
import { MotionProvider } from "./motion";
import { PublicMemberProvider } from "./account-actions";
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
      <QuickNavigation />
      {workspace ? children : (
        <PublicMemberProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </PublicMemberProvider>
      )}
    </MotionProvider>
  );
}
