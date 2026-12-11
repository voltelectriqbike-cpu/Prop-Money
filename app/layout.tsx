import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/src/config/site";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import WhatsAppLiveChat from "@/components/support/WhatsAppLiveChat";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

export const viewport: Viewport = {
  themeColor: "#059669",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Prop Money Australia | Realistic Film & Polymer Cash Stacks",
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Prop Money Australia supplies realistic polymer prop money ($5-$100) for film, TV, music videos, and teller training with fast nationwide dispatch.",
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.creator, url: siteConfig.url }],
  creator: siteConfig.creator,
  publisher: siteConfig.brandName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteConfig.url,
    siteName: siteConfig.brandName,
    title: "Prop Money Australia | Realistic Film & Polymer Cash Stacks",
    description:
      "Prop Money Australia supplies realistic polymer prop money ($5-$100) for film, TV, music videos, and teller training with fast nationwide dispatch.",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Prop Money Australia - Realistic Film & Stage Polymer Notes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prop Money Australia | Realistic Film & Polymer Cash Stacks",
    description:
      "Shop Prop Money Australia for hyper-realistic polymer $5-$100 film notes and studio cash stacks with fast dispatch.",
    creator: "@PropMoneyAU",
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}>
      <head>
        <meta
          name="google-site-verification"
          content="6Op7Aq4HnM24rcPLD3yplUvFvvOeRnOZpcFO32VrHso"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased flex flex-col selection:bg-emerald-500 selection:text-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppLiveChat />
      </body>
    </html>
  );
}
