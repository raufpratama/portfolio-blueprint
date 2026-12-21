import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Absolute base for share-image URLs. Set SITE_URL for a custom domain;
// on Vercel it falls back to the production domain.
const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = "Rauf Pratama — Technical Lead & Frontend / Mobile Engineer";
const description =
  "Technical Lead and Frontend / Mobile Engineer with 7+ years building web and mobile apps with React, React Native and TypeScript.";

// Share images come from app/opengraph-image.jpg and app/twitter-image.jpg.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "rauf.sys — Technical Lead & Frontend / Mobile Engineer",
  description: `Rauf Pratama — ${description}`,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "rauf.sys",
    title,
    description,
    locale: "id_ID",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0f0f0" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
};

// Sets the theme before first paint so there is no flash of the wrong theme.
// Saved choice wins; otherwise follow the system setting.
const themeScript = `(function(){try{var t=localStorage.getItem("rauf_theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-surface font-sans text-on-surface antialiased">{children}</body>
    </html>
  );
}
