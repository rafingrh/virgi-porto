import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }
    : {}),
  title: { default: "Veyof Studio | Virgiawan Oktavian Firdaus", template: "%s | Veyof Studio" },
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { alternates: { canonical: "/" } } : {}),
  description:
    "Portofolio Virgiawan Oktavian Firdaus, interior designer dan drafter di Bintaro, Tangerang Selatan.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Veyof Studio",
    title: "Veyof Studio | Virgiawan Oktavian Firdaus",
    description: "Portofolio desain interior dan drafting Virgiawan Oktavian Firdaus di Bintaro, Tangerang Selatan.",
  },
  twitter: {
    card: "summary",
    title: "Veyof Studio | Virgiawan Oktavian Firdaus",
    description: "Portofolio desain interior dan drafting Virgiawan Oktavian Firdaus di Bintaro, Tangerang Selatan.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Lewati ke konten</a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
