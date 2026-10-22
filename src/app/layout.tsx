import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
export const metadata: Metadata = {
  metadataBase: new URL("https://gfgmiet.vercel.app"),
  title: {
    default: "GFG MIET — Your campus. Your coding community.",
    template: "%s · GFG MIET",
  },
  description:
    "Learn DSA, build real projects and grow together with the GeeksforGeeks Campus Body at MIET.",
  openGraph: {
    title: "GeeksforGeeks Campus Body MIET",
    description:
      "A community for the curious. A place to learn, build and belong.",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
