import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AppShell } from "@/dashboard/AppShell";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "../Static/fonts/Inter/Inter-Regular.ttf", weight: "400" },
    { path: "../Static/fonts/Inter/Inter-SemiBold.ttf", weight: "600" },
    { path: "../Static/fonts/Inter/Inter-Bold.ttf", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "Shiam Hossain — Full-Stack Developer (React, Next.js, TypeScript, Node.js) with 5+ years of experience building fast, accessible and well-tested web applications.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shiam Hossain — Full-Stack Developer | React & Next.js",
    template: "%s · Shiam Hossain",
  },
  description,
  authors: [{ name: "Shiam Hossain" }],
  manifest: "/manifest.json",
  icons: { icon: "/favicon.ico", apple: "/logo192.png" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Shiam Hossain — Full-Stack Developer",
    description,
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: "#00cf5d",
};

// Applies the saved theme before the page paints, so dark-mode visitors never see a light flash.
const themeScript = `try{if(localStorage.getItem('dark_theme')==='1'){document.documentElement.classList.add('dark')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script may add class="dark" before React hydrates.
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* Browser extensions such as Grammarly add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
