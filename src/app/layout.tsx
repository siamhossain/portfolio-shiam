import type { Metadata, Viewport } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";
import "../Static/StyleSheets/fonts.css";
import "../Static/StyleSheets/theme.css";
import "../Static/StyleSheets/global.css";

const siteUrl = "https://shiam-hossain.vercel.app";
const description =
  "Shiam Hossain — Full-Stack Developer (React, Next.js, TypeScript, Node.js) with 5+ years of experience building fast, accessible and well-tested web applications.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shiam Hossain — Full-Stack Developer | React & Next.js",
  description,
  authors: [{ name: "Shiam Hossain" }],
  alternates: { canonical: "/" },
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
