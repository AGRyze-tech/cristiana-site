import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm",
  display: "swap",
});

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F4" },
    { media: "(prefers-color-scheme: dark)", color: "#111720" },
  ],
};

export const metadata: Metadata = {
  title: "Cristiana de França Monteiro — Psicóloga · CRP 15/7813 · Maceió, AL",
  description:
    "Psicóloga, Assistente Social e Neuropsicóloga Clínica em Maceió, AL. Psicoterapia, Avaliação Psicológica e Neuropsicológica. Presencial e Online.",
  keywords: ["psicóloga maceió", "neuropsicóloga", "psicoterapia", "avaliação neuropsicológica", "CRP 15/7813"],
  openGraph: {
    title: "Cristiana de França Monteiro — Psicóloga",
    description: "Seus sintomas têm uma história. Psicoterapia, avaliação psicológica e neuropsicológica em Maceió, AL.",
    type: "website",
    locale: "pt_BR",
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('cm-theme')||(window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Blocking theme script — sets data-theme before first paint to prevent FOUC */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${playfair.variable} ${dmSans.variable} antialiased`}>
        {/* Skip to main content — keyboard & screen reader accessibility */}
        <a href="#main" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
