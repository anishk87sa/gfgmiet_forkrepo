import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/tokens.css";
import "./globals.css";
import "@/styles/public.css";
import "@/styles/workspace.css";
import "@/styles/learning.css";
import { SiteFrame } from "@/components/site-frame";

const geist = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-geist",
  display: "swap",
  weight: "100 900",
});
const jakarta = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  display: "swap",
  weight: "200 800",
});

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
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${jakarta.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
