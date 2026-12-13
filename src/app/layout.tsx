import type { Metadata, Viewport } from "next";
import {
  Anton,
  Inter,
  Instrument_Serif,
  JetBrains_Mono,
  Noto_Sans_Thai,
  Playfair_Display,
} from "next/font/google";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ColumnGuides, GrainOverlay } from "@/components/layout/Atmosphere";
import { themeInitScript } from "@/components/layout/ThemeToggle";
import { Providers } from "@/components/layout/Providers";
import { pageMetadata, site } from "@/content/site";
import "./globals.css";

const display = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

/** Thai glyphs for the /th pages (owner choice 2026-12-13). Listed after each Latin font in globals.css, so
 * Thai characters fall back to it while Latin keeps Inter / Anton / JetBrains Mono. */
const thai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  weight: ["400", "500", "600", "700"],
  subsets: ["thai"],
  display: "swap",
});

/** High-contrast didone for the hero name + statement (owner reference, 2026-12-13). */
const didone = Playfair_Display({
  variable: "--font-playfair",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.defaultTitle,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  // Home defaults; pages override title/description/canonical via pageMetadata().
  ...pageMetadata({ path: "/" }),
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // data-theme is set by themeInitScript before hydration.
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable} ${didone.variable} ${thai.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        id="top"
        className="flex min-h-dvh flex-col bg-bg font-sans text-fg"
      >
        <a
          href="#main"
          className="label fixed top-4 left-4 z-[70] -translate-y-24 rounded-full bg-fg px-5 py-3 text-bg focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <ColumnGuides />
          <Nav />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          <GrainOverlay />
        </Providers>
      </body>
    </html>
  );
}
