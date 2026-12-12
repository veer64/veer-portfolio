import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import Masthead from "@/components/Masthead";
import ZoomWrapper from "@/components/ZoomWrapper";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["italic"],
  axes: ["opsz", "SOFT"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://veer-sanghavi-64.vercel.app"),
  title: "Veer Sanghavi · The Comeback Kid",
  description:
    "Vol. 01 · A portfolio by Veer Sanghavi. AI Engineer working with LLMs, RAG, agents, and computer vision. Builder of FPL Copilot (fplcopilot.app). Currently at the American Arbitration Association, previously New York Life.",
  openGraph: {
    title: "Veer Sanghavi · The Comeback Kid",
    description:
      "Vol. 01 · A portfolio. AI Engineer working with LLMs, RAG, agents, and computer vision. Builder of FPL Copilot.",
    url: "https://veer-sanghavi-64.vercel.app",
    siteName: "Veer Sanghavi · Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Veer Sanghavi · The Comeback Kid · Vol. 01",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veer Sanghavi · The Comeback Kid",
    description:
      "Vol. 01 · A portfolio. AI Engineer working with LLMs, RAG, agents, and computer vision. Builder of FPL Copilot.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jetbrainsMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Masthead />
          <ZoomWrapper>
            {children}
          </ZoomWrapper>
      </body>

    </html>
  );
}