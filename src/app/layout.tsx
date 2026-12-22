// Deploy V2-Test-Dashboard-Fix
import { Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/Navbar";
import CookieBanner from "@/components/CookieBanner";
import RiskBanner from "@/components/RiskBanner";
import FloatingChat from "@/components/FloatingChat";
import { MaintenanceMode } from "@/components/MaintenanceMode";
import { VisitorTracker } from "@/components/VisitorTracker";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import Link from "next/link";
import type { Metadata, Viewport } from "next";

const outfit = Outfit({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kopytrading.com"),
  title: {
    default: "KopyTrading | Bots de Trading Avanzados para MT5",
    template: "%s | KopyTrading"
  },
  description: "Algoritmos cuantitativos para MetaTrader 5 en Oro (XAUUSD). Prueba gratis 30 días en DEMO con gestión automática de riesgo.",
  keywords: ["Trading Bots", "MT5", "MetaTrader 5", "Expert Advisors", "Oro", "XAUUSD", "Trading Algorítmico", "Trading Automático", "KopyTrading", "MQL5"],
  authors: [{ name: "KopyTrading Team" }],
  creator: "KopyTrading",
  publisher: "KopyTrading",
  alternates: {
    canonical: "https://www.kopytrading.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://www.kopytrading.com",
    siteName: "KopyTrading",
    title: "KopyTrading | Bots de Trading Algorítmico para MT5",
    description: "Algoritmos cuantitativos especializados en Oro (XAUUSD) para MetaTrader 5. Prueba gratuita de 30 días en cuenta DEMO.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KopyTrading Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KopyTrading | Bots de Trading MT5",
    description: "Algoritmos avanzados para traders que quieren resultados reales en MT5.",
    images: ["/og-image.png"],
    creator: "@kopytrading",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "google6360705432bda5d2",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isMaintenance = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true";

  return (
    <html lang="es" className="dark">
      <head>
        <meta name="google-adsense-account" content="ca-pub-7217883854605334" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <Script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7217883854605334"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QWJ1GK9417"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QWJ1GK9417');
          `}
        </Script>
        {/* Schema.org JSON-LD — SSR nativo con BreadcrumbList, WebPage, SoftwareApplication, about y mentions */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://www.kopytrading.com/#organization",
                "name": "KopyTrading",
                "url": "https://www.kopytrading.com",
                "logo": "https://www.kopytrading.com/logo-kopytrading.png",
                "sameAs": [
                  "https://t.me/Kopytrading",
                  "https://www.facebook.com/profile.php?id=61591397057399"
                ],
                "description": "Plataforma de software algorítmico y bots cuantitativos para MetaTrader 5."
              },
              {
                "@type": "WebSite",
                "@id": "https://www.kopytrading.com/#website",
                "name": "KopyTrading",
                "url": "https://www.kopytrading.com",
                "description": "Automatiza tu trading en MetaTrader 5 con nuestros bots de alta precisión en Oro (XAUUSD), Bitcoin y Forex.",
                "publisher": {
                  "@id": "https://www.kopytrading.com/#organization"
                }
              },
              {
                "@type": "WebPage",
                "@id": "https://www.kopytrading.com/#webpage",
                "url": "https://www.kopytrading.com",
                "name": "KopyTrading | Bots de Trading Avanzados para MetaTrader 5",
                "description": "Bots de trading algorítmico de alta precisión para MetaTrader 5 en Oro (XAUUSD), Bitcoin y Forex.",
                "isPartOf": {
                  "@id": "https://www.kopytrading.com/#website"
                },
                "about": [
                  {
                    "@type": "Thing",
                    "name": "Algorithmic Trading",
                    "sameAs": "https://en.wikipedia.org/wiki/Algorithmic_trading"
                  },
                  {
                    "@type": "Thing",
                    "name": "MetaTrader 5",
                    "sameAs": "https://en.wikipedia.org/wiki/MetaTrader_5"
                  },
                  {
                    "@type": "Thing",
                    "name": "Expert Advisors"
                  }
                ],
                "mentions": [
                  {
                    "@type": "Thing",
                    "name": "XAUUSD"
                  },
                  {
                    "@type": "Thing",
                    "name": "Bitcoin"
                  },
                  {
                    "@type": "Thing",
                    "name": "Automated Trading Bots"
                  }
                ]
              },
              {
                "@type": "SoftwareApplication",
                "@id": "https://www.kopytrading.com/#software",
                "name": "KopyTrading MT5 Expert Advisors",
                "applicationCategory": "FinanceApplication",
                "operatingSystem": "Windows, MetaTrader 5",
                "url": "https://www.kopytrading.com/bots",
                "description": "Sistemas de trading automático cuantitativo para MetaTrader 5 especializados en Oro XAUUSD (MAIKO ASIAN BREAKOUT PRO y MAIKO PRO GOLD YANE v11.35).",
                "offers": {
                  "@type": "Offer",
                  "price": "0.00",
                  "priceCurrency": "EUR",
                  "availability": "https://schema.org/InStock",
                  "url": "https://www.kopytrading.com/bots"
                }
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://www.kopytrading.com/#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Inicio",
                    "item": "https://www.kopytrading.com"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Bots MT5",
                    "item": "https://www.kopytrading.com/bots"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "Resultados",
                    "item": "https://www.kopytrading.com/resultados"
                  }
                ]
              }
            ]
          }) }}
        />
      </head>
      <body className={`${outfit.className} min-h-screen bg-black text-slate-50 antialiased selection:bg-brand/30 selection:text-white overflow-x-hidden`}>

        {isMaintenance ? (
          <MaintenanceMode />
        ) : (
          <Providers>
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-4 focus:left-4 focus:p-4 focus:bg-brand focus:text-white focus:rounded-lg focus:text-sm">
              Saltar al contenido principal
            </a>
            <Navbar />
            <main id="main-content" className="main-wrapper">
              {children}
            </main>
            <footer className="border-t border-white/5 pt-16 pb-12 px-4 sm:px-6 lg:px-8 bg-black main-wrapper">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                  {/* Columna 1: Marca y Logo */}
                  <div className="col-span-1 sm:col-span-2 lg:col-span-1 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 p-0.5 bg-black">
                        <img src="/logo-kopytrading.png" alt="KopyTrading Logo" width={40} height={40} loading="lazy" className="w-full h-full object-cover rounded-[0.5rem]" />
                      </div>
                      <span className="font-black text-lg sm:text-2xl tracking-tighter uppercase text-white">KopyTrading</span>
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed max-w-xs">
                      Tecnología algorítmica de alta precisión diseñada para traders que buscan consistencia en MetaTrader 5.
                    </p>
                  </div>

                  {/* Columna 2: Productos */}
                  <div className="space-y-4">
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest">Sistemas</h4>
                    <ul className="space-y-2 text-xs text-text-muted">
                      <li><Link href="/bots/cmn9hf8yc0000vhbcq9hbxk0j" className="hover:text-accent transition-colors">MAIKO PRO GOLD YANE DEMO v11.35 (M5)</Link></li>
                      <li><Link href="/bots/cmx7mhb0c0000vhx4vgdkaaxr" className="hover:text-accent transition-colors">MAIKO PRO ASIAN DEMO v1 (M1)</Link></li>
                      <li><Link href="/bots/cmn9hf9440001vhbclffx9no6" className="hover:text-accent transition-colors">MAIKO PRO GOLD YANE REAL v11.35 (M5)</Link></li>
                      <li><Link href="/bots/cmx7mhb6f0001vhx4dyhx8e4a" className="hover:text-accent transition-colors">MAIKO PRO ASIAN REAL v1 (M1)</Link></li>
                      <li><Link href="/bots" className="hover:text-accent transition-colors font-semibold text-accent/80">Todos los Bots →</Link></li>
                    </ul>
                  </div>

                  {/* Columna 3: Información */}
                  <div className="space-y-4">
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest">Recursos</h4>
                    <ul className="space-y-2 text-xs text-text-muted">
                      <li><Link href="/calculadora-riesgo" className="hover:text-accent transition-colors font-semibold text-brand-light">Calculadora de Riesgo MT5</Link></li>
                      <li><Link href="/articulos" className="hover:text-accent transition-colors">Blog & Análisis</Link></li>
                      <li><Link href="/activos" className="hover:text-accent transition-colors">Activos Disponibles</Link></li>
                      <li><Link href="/faq" className="hover:text-accent transition-colors">Preguntas Frecuentes</Link></li>
                      <li><Link href="/instalar" className="hover:text-accent transition-colors font-semibold text-accent/80">Guía de Instalación</Link></li>
                    </ul>
                  </div>

                  {/* Columna 4: Soporte y Legal */}
                  <div className="space-y-4">
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest">Compañía</h4>
                    <ul className="space-y-2 text-xs text-text-muted">
                      <li><Link href="/sobre-nosotros" className="hover:text-accent transition-colors">Sobre Nosotros</Link></li>
                      <li><Link href="/contacto" className="hover:text-accent transition-colors">Contacto</Link></li>
                      <li><Link href="https://t.me/Kopytrading" target="_blank" className="hover:text-accent transition-colors">Únete al Canal de Telegram</Link></li>
                      <li><Link href="https://www.facebook.com/profile.php?id=61591397057399" target="_blank" className="hover:text-accent transition-colors">Síguenos en Facebook</Link></li>
                      <li><Link href="/legal/privacidad" className="hover:text-accent transition-colors">Privacidad</Link></li>
                      <li><Link href="/legal/terminos" className="hover:text-accent transition-colors">Términos y Condiciones</Link></li>
                      <li><Link href="/legal/cookies" className="hover:text-accent transition-colors">Política de Cookies</Link></li>
                      <li><Link href="/legal/riesgo" className="hover:text-accent transition-colors font-bold text-danger/80">Aviso de Riesgo</Link></li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col items-center gap-6">
                  <div className="flex flex-col items-center gap-2 text-[10px] text-text-muted/40 text-center max-w-3xl">
                    <p suppressHydrationWarning>© {new Date().getFullYear()} KopyTrading. Todos los derechos reservados.</p>
                    <p className="mt-4 leading-relaxed text-xs">
                      <strong className="text-white">KopyTrading es EXCLUSIVAMENTE un proveedor de software tecnológico. NO somos asesores financieros ni proporcionamos recomendaciones de inversión.</strong><br/>
                      El trading en CFDs, Forex y Criptomonedas conlleva un <strong>ALTO RIESGO</strong> de pérdida rápida de capital debido al apalancamiento. Los rendimientos pasados de nuestros algoritmos (backtests o cuentas auditadas) no garantizan beneficios futuros. Al utilizar nuestro software, aceptas que eres el único responsable de tus decisiones de trading. Nunca operes con dinero que no te puedas permitir perder.
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                        <span className="text-accent/40 font-bold uppercase tracking-[0.2em]">E-E-A-T Certified</span>
                        <span className="w-1 h-1 rounded-full bg-white/10"></span>
                        <span className="text-accent/40 font-bold uppercase tracking-[0.2em]">SSL Secure Encryption</span>
                    </div>
                  </div>
                </div>
              </div>
            </footer>
            <CookieBanner />
            <RiskBanner />
            <FloatingChat />
            <VisitorTracker />
            <Analytics />
            <SpeedInsights />
          </Providers>
        )}
      </body>
    </html>
  );
}
