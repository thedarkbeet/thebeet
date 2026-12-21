import type { Metadata } from "next";

import social from "../../design-system/assets/social.png";
import "./globals.css";

const title = "Serhii Buriak | Full-stack Developer in Calgary";
const description
  = "I build web applications with TypeScript, React, Next.js and PostgreSQL. Explore my projects, experience and network security training.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://thebeet.dev"),
  openGraph: {
    title,
    description,
    type: "profile",
    siteName: "thebeet.dev",
    images: [{ url: social.src, width: social.width, height: social.height, alt: "Serhii Buriak • Full-stack Developer • thebeet.dev" }],
  },
};

const init = `try { if (localStorage.getItem('theme') === 'light') document.documentElement.dataset.theme = 'light' } catch {}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Serhii Buriak",
              "jobTitle": "Full-stack Developer",
              "url": "https://thebeet.dev",
              "sameAs": ["https://github.com/thedarkbeet"],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
