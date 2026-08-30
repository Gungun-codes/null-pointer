import { Martel, Karla, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

const martel = Martel({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-serif",
  display: "swap",
});

const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "SchemeSetu — Every scheme you qualify for",
  description:
    "A private, personal reading of every government scheme available to you — matched against your exact profile, ranked by fit, and explained without the jargon.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${martel.variable} ${karla.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before paint so dark mode doesn't flash light first.
            Defaults to light unless the person has explicitly chosen dark. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('schemesetu-theme');
                if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-sans), sans-serif" }}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}