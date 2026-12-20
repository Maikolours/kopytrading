import { ResultsGallery } from "@/components/ResultsGallery";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nuestros Activos | KopyTrading",
  description: "Explora nuestros algoritmos activos en Oro (XAUUSD) para MetaTrader 5: MAIKO ASIAN BREAKOUT PRO y MAIKO PRO GOLD YANE v11.35.",
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

const ASSETS = [
  {
    id: "XAUUSD",
    href: "/bots/cmxgk3mhv0000vhvoqao94qeq",
    name: "MAIKO ASIAN BREAKOUT PRO ⚡",
    desc: "Rupturas limpias de caja asiática en ORO (XAUUSD M5). 1 sola operación al día, 0 rejilla, SL/BE/Trailing en bróker y validado en 254M de ticks reales (+297.2%).",
    icon: "⚡",
    stats: "XAUUSD M5 | 0 Rejilla · Demo 30 Días",
    color: "border-amber-400/50 shadow-amber-500/15",
    theme: "theme-gold",
  },
  {
    id: "XAUUSD",
    href: "/bots/cmn9hf8yc0000vhbcq9hbxk0j",
    name: "MAIKO PRO GOLD YANE v11.35 🏆",
    desc: "Motor cuantitativo propietario en ORO (XAUUSD M5) con gestión automática de riesgo, filtros estructurales y panel HUD Pro Manager.",
    icon: "🏆",
    stats: "XAUUSD M5 | Precisión · Demo 30 Días",
    color: "border-emerald-400/45 shadow-emerald-500/15",
    theme: "theme-gold",
  },
];

export default function ActivosPage() {
  return (
    <div className="min-h-screen bg-bg-dark pt-20 md:pt-24 pb-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 px-6 sm:px-6 lg:px-8 mb-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-white transition-colors">
          <span>←</span> Volver al inicio
        </Link>
      </div>

      <section className="px-6 sm:px-6 lg:px-8 mb-16 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand-light text-xs font-semibold tracking-widest uppercase mb-4">
            Ecosistema Activo · Oro (XAUUSD)
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-3 uppercase tracking-tighter italic leading-tight break-words">
            Nuestros <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-accent">Algoritmos Activos</span>
          </h1>

          <p className="text-text-muted text-sm sm:text-base max-w-2xl mx-auto mb-10 font-light">
            No operamos todo el mercado, solo donde la ventaja estadística está contrastada. Descubre nuestros dos motores activos en Oro (XAUUSD) disponibles gratis 30 días en cuenta DEMO.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ASSETS.map((asset, i) => (
              <Link
                key={i}
                href={asset.href}
                className={`glass-card border-2 ${asset.color} rounded-[2.5rem] p-6 sm:p-8 text-center hover:scale-[1.03] transition-all group relative overflow-hidden flex flex-col items-center justify-between min-h-[360px] shadow-2xl ${asset.theme}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--theme-color)]/10 to-transparent pointer-events-none" />

                <div className="relative z-10 w-full">
                  <div className="text-6xl sm:text-7xl mb-6 group-hover:scale-110 transition-transform duration-500">{asset.icon}</div>
                  <h3 className="text-white font-black text-2xl sm:text-3xl mb-4 group-hover:text-amber-300 transition-colors uppercase tracking-tighter italic">{asset.name}</h3>
                  <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-8 font-medium opacity-85">{asset.desc}</p>
                </div>

                <div className="relative z-10 w-full pt-6 border-t border-white/10 space-y-4">
                  <div className="text-[11px] font-black text-emerald-400 uppercase tracking-[0.2em]">{asset.stats}</div>
                  <div className="inline-flex items-center gap-3 text-brand-light font-black text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                    Ver Ficha y Activar Demo <span className="text-xl">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div id="resultados" className="py-20 border-y border-white/5 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 border border-success/20 text-success text-[10px] font-bold tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Auditoría y Seguimiento
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter italic mb-4">Resultados Verificados</h2>
            <p className="text-text-muted text-base max-w-xl mx-auto">Transparencia matemática sobre 254 millones de ticks reales.</p>
          </div>
          <ResultsGallery />
        </div>
      </div>

      <section className="py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand/5 backdrop-blur-3xl -z-10" />
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-black text-white mb-6 italic uppercase tracking-wider leading-relaxed">
            La consistencia no es suerte, <br />es <span className="text-brand-light underline decoration-brand/30 underline-offset-8">matemática</span>.
          </h2>
          <p className="text-text-muted text-base mb-10 max-w-xl mx-auto font-light">
            Activa tu prueba gratuita de 30 días en cuenta DEMO y evalúa nuestros algoritmos directamente en tu MetaTrader 5.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/bots" className="inline-block bg-brand hover:bg-brand-light text-white font-black py-5 px-14 rounded-full transition-all shadow-[0_0_40px_rgba(139,92,246,0.6)] uppercase tracking-widest text-sm hover:-translate-y-1">
              Ir al Catálogo de Bots
            </Link>
            <Link href="/faq" className="inline-block glass-card border border-white/10 hover:border-white/20 text-white font-bold py-5 px-10 rounded-full transition-all uppercase tracking-widest text-xs">
              Tengo Dudas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
