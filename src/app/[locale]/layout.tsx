import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Orbitron } from "next/font/google";
import { hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { JsonLd, SiteFooter, SiteHeader } from "@/components/site";
import { routing } from "@/i18n/routing";
import { StickyBanner } from "@/components/ads/StickyBanner";
import { SidebarAds } from "@/components/ads/SidebarAds";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Orbitron({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-display" });

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CID = process.env.NEXT_PUBLIC_CLARITY_ID;
const AD_KEY = process.env.NEXT_PUBLIC_AD_NATIVE_BANNER;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ps5emulator.wiki";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const image = `${siteUrl}/images/hero.webp`;
  return {
    metadataBase: new URL(siteUrl),
    icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
    manifest: "/site.webmanifest",
    ...(locale !== "en" ? { robots: { index: false, follow: true } } : {}),
    title: { default: "PS5 Emulator for PC Wiki", template: "%s" },
    description: "Fan tracker for PS5 emulation on PC — Kyty PS5 and every real project, the compatible games list, PC requirements and safe download guidance.",
    openGraph: { type: "website", locale, url: siteUrl, siteName: "PS5 Emulator for PC Wiki", images: [{ url: image }] },
    twitter: { card: "summary_large_image", images: [image] },
    alternates: { canonical: siteUrl, languages: { en: siteUrl, "x-default": siteUrl } },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PS5 Emulator for PC Wiki",
    url: siteUrl,
    logo: `${siteUrl}/android-chrome-512x512.png`,
    image: `${siteUrl}/images/hero.webp`,
  };

  return (
    <html lang={locale} className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <StickyBanner />
        <SidebarAds />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <NextIntlClientProvider messages={messages}>
            <JsonLd data={organization} />
            <SiteHeader locale={locale} />
            {children}
            <SiteFooter locale={locale} />
          </NextIntlClientProvider>
        </ThemeProvider>
      
      {GA_ID && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" /><Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script></>}
      {CID && <Script id="clarity" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CID}");`}</Script>}
      {AD_KEY && <div id={`container-${AD_KEY}`} className="container max-w-2xl mx-auto my-6 min-h-[90px]" />}
      {AD_KEY && <Script id="ad-native" strategy="afterInteractive" src={`https://bauval.org/21/${AD_KEY}`} data-cfasync="false" />}
      {process.env.NEXT_PUBLIC_AD_SOCIALBAR && <Script id="ad-socialbar" strategy="afterInteractive" src={`https://bauval.org/14/${process.env.NEXT_PUBLIC_AD_SOCIALBAR}`} data-cfasync="false" />}
    </body>
    </html>
  );
}
