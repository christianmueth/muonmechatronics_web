import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

/** Rounded and geometric, like the lettering in the logo. */
const outfit = Outfit({ subsets: ["latin"], variable: "--font-main" });

const TITLE = "Muon Mechatronics | AI Software for Work, Study and Creativity";
const DESCRIPTION =
  "Muon Mechatronics builds AI software that does the work: Mate-E, QuickStud-E, SmartArts-E, SmartMove-E, SingSong-E and Currents-E.";
const SHARE_IMAGE = { url: "/share-card.jpg", type: "image/jpeg", width: 1200, height: 630, alt: "Muon Mechatronics: AI software that does the work" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.muonmechatronics.com"),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Muon Mechatronics",
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/", siteName: "Muon Mechatronics", type: "website", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

export const viewport: Viewport = { themeColor: "#040812", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={outfit.variable}>{children}</body>
    </html>
  );
}
