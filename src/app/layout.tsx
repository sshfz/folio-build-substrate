import type { Metadata } from "next";
import "./globals.css";
import { UIProviders, SiteNav, StickyFooter } from "./components/SiteChrome";
import { Plus_Jakarta_Sans } from "next/font/google";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Ava Morrow – Visual Designer",
  description: "Portfolio of visual designer Ava Morrow: brand systems, digital product visuals, and experiential design.",
  icons: [{ rel: "icon", url: "/favicon.ico" }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${font.className} bg-background text-foreground`}>
        <UIProviders>
          <SiteNav />
          {children}
          <StickyFooter />
        </UIProviders>
      </body>
    </html>
  );
}
