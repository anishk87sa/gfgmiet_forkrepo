import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { QuickNavigation } from "./quick-navigation";
import { MotionProvider } from "./motion";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <SiteHeader />
      <QuickNavigation />
      {children}
      <SiteFooter />
    </MotionProvider>
  );
}
