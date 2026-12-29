import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Instrument_Serif,
} from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL in Phase 6 once the production domain is chosen.
  // Until then absolute URLs (sitemap, OG) stay unconfigured rather than wrong.
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Karanam Maharnish — Cybersecurity Engineering Student",
    template: "%s | Karanam Maharnish",
  },
  description:
    "Karanam Maharnish is a cybersecurity engineering student exploring security engineering, software, systems, and AI security through independent projects. Security is an engineering problem.",
  authors: [{ name: "Karanam Maharnish", url: "https://github.com/Maharnishk" }],
  applicationName: "Karanam Maharnish Portfolio",
  openGraph: {
    type: "website",
    siteName: "Karanam Maharnish",
    locale: "en_US",
    title: "Karanam Maharnish — Cybersecurity Engineering Student",
    description:
      "Cybersecurity engineering student exploring security engineering, software, systems, and AI security. Security is an engineering problem.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Karanam Maharnish — security is an engineering problem.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karanam Maharnish — Cybersecurity Engineering Student",
    description:
      "Cybersecurity engineering student exploring security engineering, software, systems, and AI security. Security is an engineering problem.",
    images: ["/og-image.png"],
  },
};

const THEME_INIT = `try{var t=window.localStorage.getItem("maharnish-theme");if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
