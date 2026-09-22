import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue, Oswald } from "next/font/google";
import "./globals.css";
import { scriptAntiPiscada } from "./components/ThemeToggle";
import { SITE, SITE_URL } from "./site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-tag",
  subsets: ["latin"],
});

const description =
  "Liga oficial de X1 e X2 de futebol em Belo Horizonte (MG). Cinturão do Rei e da Rainha da Norte, confrontos, notícias e a próxima edição em 01/11/2026.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "X1 da Norte — Liga de X1 de futebol em Belo Horizonte (MG)",
    template: "%s | X1 da Norte",
  },
  description,
  applicationName: SITE.name,
  keywords: [
    "x1 da norte",
    "x1 de futebol bh",
    "x1 belo horizonte",
    "x2 de futebol bh",
    "campeonato de x1 mg",
    "rei da norte",
    "rainha da norte",
    "arena águia dourada",
  ],
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: SITE.name,
    title: "X1 da Norte — Aonde os brabos se encontram",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "X1 da Norte — Aonde os brabos se encontram",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  category: "sports",
  verification: {
    google: "i3934g5fhz-V87t4FJSzhxT3P23LSjaaLTXxqRXLbTo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} ${oswald.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptAntiPiscada }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
