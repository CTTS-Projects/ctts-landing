import type { Metadata, Viewport } from "next";
import { Albert_Sans, JetBrains_Mono, Urbanist } from "next/font/google";
import { THEME_SCRIPT } from "./components/themeScript";
import "./globals.css";

const display = Urbanist({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--nf-display" });
const body = Albert_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--nf-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--nf-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ctts.io"),
  title: "CTTS: AI, cybersecurity and digital trading insight",
  description:
    "CTTS builds AI automation, cybersecurity and digital-currency trading insight for SMEs, fintechs and investors worldwide.",
  openGraph: {
    title: "CTTS: AI, cybersecurity and digital trading insight",
    description: "AI automation, cybersecurity and trading insight for SMEs, fintechs and investors.",
    url: "https://ctts.io",
    siteName: "CTTS",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0C1B33",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
