import type { ReactNode } from "react";
import type { Viewport } from "next";
import localFont from "next/font/local";
import { Navigation } from "@/components/Navigation";
import { profile } from "@/content/profile";
import "@/styles/base.css";
import "@/styles/cover.css";

const dm = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-standard-normal.woff2",
  weight: "100 1000",
  display: "swap",
  variable: "--dm",
});

export const viewport: Viewport = { themeColor: "#f6f6f3", viewportFit: "cover" };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" className={dm.variable}>
    <body id="home">
      <a className="skip" href="#main">Skip to content</a>
      <Navigation name={profile.name} resume={profile.resume}/>
      {children}
    </body>
  </html>;
}
