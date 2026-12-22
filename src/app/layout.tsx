import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono, Newsreader } from "next/font/google";
import { industries } from "@/content/industries";
import { Toaster } from "@/components/ui/sonner";
import { shareImage, siteUrl } from "@/content/site-url";
import "./globals.css";

/* A3M type: Instrument Sans for text and headings, as on thea3m.com */
const sans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Instrument_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const accent = Instrument_Serif({
  variable: "--font-accent",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const serif = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const title = "A3M Biz | AI operating systems built for every industry";
const description =
  `Industry-native business software with AI agents on every desk. Run operations, money and people from one live command centre, designed around how your business actually works. Explore ${industries.length} live industry dashboards.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | A3M Biz" },
  description,
  applicationName: "A3M Biz",
  keywords: [
    "AI business software",
    "industry software India",
    "business operating system",
    "AI agents for business",
    "ERP for SMEs",
    "MSME software",
    "manufacturing dashboard",
    "distributor software",
    "restaurant management software",
    "pharma distribution software",
    "solar EPC software",
    "A3M Biz",
    "A3M",
  ],
  authors: [{ name: "A3M" }],
  creator: "A3M",
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", locale: "en_IN", siteName: "A3M Biz", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "business software",
};

export const viewport: Viewport = {
  themeColor: "#0a0809",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${sans.variable} ${display.variable} ${accent.variable} ${mono.variable} ${serif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster theme="light" position="bottom-left" offset={{ bottom: 96, left: 16 }} mobileOffset={{ bottom: 88, left: 12, right: 12 }} visibleToasts={2} />
      </body>
    </html>
  );
}
