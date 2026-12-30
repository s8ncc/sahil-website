import type { Metadata } from "next";
import "./globals.css";

import VercelAnalytics from "./analytics";
import { THEME_SCRIPT } from "./components/theme-script";

export const metadata: Metadata = {
  metadataBase: new URL("https://gensahilsingh.vercel.app"),
  title: "Sahil Singh",
  description:
    "Student researcher working across physics-informed machine learning, computational cardiology, world models, and embedded systems.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
  // The card shown when a link to the site is shared.
  openGraph: {
    type: "website",
    siteName: "Sahil Singh",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sahil Singh. Student researcher in machine learning, computational cardiology and robotics.",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link
          rel="preload"
          href="/fonts/source-sans-3.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
        <VercelAnalytics />
      </body>
    </html>
  );
}
