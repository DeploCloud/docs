import "../global.css";
import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { ScrollToTop } from "@/components/scroll-to-top";
import { ClipboardFallback } from "@/components/clipboard-fallback";
import { DocsRootProvider } from "@/components/docs-root-provider";
import Script from "next/script";
import { asLang, htmlLang, i18n, isLang } from "@/lib/i18n";
import { messages, translator } from "@/lib/messages";
import { browserLanguage } from "@/lib/browser-language";
import { origin } from "@/lib/base-path";

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const funnelSans = Funnel_Sans({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return {
    metadataBase: new URL(origin),
    title: {
      template: "%s | Deplo Docs",
      default: "Deplo Docs",
    },
    description: isLang(lang) ? translator(lang)("Documentation for Deplo.") : undefined,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = asLang((await params).lang);
  const locales = i18n.languages.map((locale) => ({ locale, name: messages[locale].displayName }));

  return (
    <html
      lang={htmlLang(lang)}
      className={`${funnelDisplay.variable} ${funnelSans.variable} antialiased selection:bg-white selection:text-black`}
      suppressHydrationWarning
    >
      <Script
        src="https://stats.idra.app/api/script.js"
        data-site-id="92b1aeff6a32"
        strategy="afterInteractive"
      />
      <body className="flex min-h-screen flex-col font-sans">
        <script dangerouslySetInnerHTML={{ __html: browserLanguage(process.env.NEXT_BASE_PATH) }} />
        <DocsRootProvider
          i18n={{
            locale: lang,
            defaultLanguage: i18n.defaultLanguage,
            hideLocale: i18n.hideLocale,
            translations: messages[lang],
            locales,
          }}
        >
          <ScrollToTop />
          <ClipboardFallback />
          {children}
        </DocsRootProvider>
      </body>
    </html>
  );
}
