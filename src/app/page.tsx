
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "KopyTrading | Bots de Trading Algorítmico para MT5",
  description: "Líderes en automatización de trading. Bots especializados en Oro (XAUUSD), Bitcoin y Forex con gestión de riesgo avanzada. Resultados reales y verificados.",
};
import { Button } from "@/components/ui/Button";
import { ProfitCalculator } from "@/components/ProfitCalculator";
import { LiveSalesPopup } from "@/components/LiveSalesPopup";
import { BotComparisonTable } from "@/components/BotComparisonTable";
import { ARTICLES } from "@/lib/constants/articles";

const TICKER_ITEMS = [
  { symbol: "XAU/USD", price: "2,934.50", change: "+0.82%", up: true },
  { symbol: "EUR/USD", price: "1.0842", change: "-0.15%", up: false },
  { symbol: "USD/JPY", price: "149.73", change: "+0.31%", up: true },
  { symbol: "BTC/USD", price: "97,421", change: "+2.14%", up: true },
  { symbol: "XAU/USD", price: "2,934.50", change: "+0.82%", up: true },
  { symbol: "EUR/USD", price: "1.0842", change: "-0.15%", up: false },
  { symbol: "USD/JPY", price: "149.73", change: "+0.31%", up: true },
  { symbol: "BTC/USD", price: "97,421", change: "+2.14%", up: true },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden bg-bg-dark overflow-guard">

      {/* === TICKER DE PRECIOS ANIMADO === */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-bg-dark/95 backdrop-blur border-b border-white/5 py-2">
        <div className="ticker-wrapper">
          <div className="ticker-inner gap-8">
            {TICKER_ITEMS.map((item, i) => (
              <span key={i} className="flex items-center gap-3 px-6">
                <span className="text-xs text-text-muted font-mono">{item.symbol}</span>
                <span className="text-xs font-bold text-white font-mono">{item.price}</span>
                <span className={`text-xs font-semibold ${item.up ? "text-success" : "text-danger"}`}>{item.up ? "▲" : "▼"} {item.change}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Fondo */}
      <div className="absolute top-0 inset-x-0 h-full w-full pointer-events-none z-0 overflow-hidden bg-blur-container">
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand/20 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute top-1/3 right-0 translate-x-1/3 w-[500px] h-[500px] bg-accent/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-gradient-to-t from-black to-transparent" />
      </div>

      <main className="flex-1 flex flex-col relative pt-28 sm:pt-32 z-10">

        {/* === LANZAMIENTO OFICIAL / OFERTA === */}
        <section className="px-4 mt-8">
          <div className="max-w-5xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 rounded-3xl blur opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-[#0c0904]/95 border-2 border-amber-500/50 rounded-2xl p-6 sm:p-8 backdrop-blur-xl flex flex-col md:flex-row items-center gap-6 overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.25)]">
                <div className="absolute top-0 right-0 p-4 opacity-15 pointer-events-none">
                  <span className="text-8xl select-none">⚡</span>
                </div>
                
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/30 via-yellow-500/20 to-amber-600/30 border border-amber-400/50 flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(245,158,11,0.4)] animate-pulse">
                  ⚡
                </div>
                
                <div className="flex-1 text-center md:text-left z-10">
                  <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[10px] font-black px-3.5 py-1 rounded-full uppercase tracking-widest mb-2 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                    <span>PRUEBA ABIERTA ? 30 D?AS GRATIS EN CUENTA DEMO</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tighter mb-2">
                    DISPONIBLES EN DEMO (30 D?AS): <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500">BREAKOUT PRO &amp; YANE v11.35</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed max-w-2xl text-xs sm:text-sm font-light">
                    Ya puedes probar gratis durante <strong className="text-amber-300 font-semibold">30 d?as en cuenta DEMO</strong> nuestros dos motores activos en <strong className="text-amber-400 font-semibold">XAUUSD (M5)</strong>: <strong className="text-white font-semibold">MAIKO ASIAN BREAKOUT PRO</strong> (0 rejilla, 1 operaci?n al d?a, validado en 254M ticks reales) y <strong className="text-emerald-300 font-semibold">MAIKO PRO GOLD YANE v11.35</strong>. <span className="text-slate-400">El resto de algoritmos (como MAIKO PRO ASIAN) y las versiones REAL siguen actualmente en producci?n y auditor?a.</span>
                  </p>
                </div>
                
                <div className="flex-shrink-0 z-10 w-full md:w-auto flex flex-col sm:flex-row gap-2.5">
                  <Link href="/bots/cmxgk3mhv0000vhvoqao94qeq">
                    <Button variant="accent" className="w-full md:w-auto bg-gradient-to-r from-amber-400 to-yellow-300 hover:brightness-110 text-slate-950 px-5 py-4 h-auto font-black uppercase tracking-wider text-xs shadow-xl shadow-amber-500/20 border-none">
                      ?? Demo BREAKOUT (30d)
                    </Button>
                  </Link>
                  <Link href="/bots/cmn9hf8yc0000vhbcq9hbxk0j">
                    <Button variant="accent" className="w-full md:w-auto bg-gradient-to-r from-emerald-400 to-teal-300 hover:brightness-110 text-slate-950 px-5 py-4 h-auto font-black uppercase tracking-wider text-xs shadow-xl shadow-emerald-500/20 border-none">
                      ?? Demo YANE (30d)
                    </Button>
                  </Link>
                  <Link href="/demo-vip">
                    <Button variant="outline" className="w-full md:w-auto border-amber-500/40 text-amber-300 hover:bg-amber-500/10 px-4 py-4 h-auto font-black uppercase tracking-wider text-xs">
                      ?? Activar Gratis
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* === HERO === */}
        <section className="flex items-center px-4 sm:px-6 lg:px-8 py-10 md:py-16 hero-section relative">
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">

            {/* Texto Hero */}
            <div className="space-y-8 text-center lg:text-left">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight uppercase italic break-words">
                Trading <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-accent">
                   Algorítmico Pro
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-text-muted max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                Algoritmos cuantitativos de alta precisión para MetaTrader 5. Gestión de riesgo blindada y control de drawdown automatizado.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link href="/bots">
                  <Button variant="accent" size="lg" className="w-full sm:w-auto px-10 h-12 text-base font-black uppercase tracking-widest shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:scale-105 transition-all">
                    Ver Catálogo
                  </Button>
                </Link>
                <Link href="/articulos" className="text-white/60 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest border-b border-white/10 pb-1">
                  Ver Resultados Reales
                </Link>
              </div>

              {/* Stats */}
              <div className="pt-8 flex flex-wrap justify-center lg:justify-start gap-10 border-t border-white/5">
                {[
                  { val: "3", label: "Algoritmos Maiko" },
                  { val: "$1.000", label: "Capital Sugerido Real" },
                  { val: "$50", label: "Mínimo Cuenta Cent" },
                  { val: "M1/M5", label: "Gráficos Oficiales Oro" },
                ].map((s, i) => (
                  <div key={i}>
                    <p className="text-3xl font-black text-white">{s.val}</p>
                    <p className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-bold mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Hero */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-brand/20 blur-[60px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="relative glass-card border border-white/10 rounded-[3rem] p-8 sm:p-10 flex flex-col justify-center overflow-hidden shadow-2xl">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand to-transparent" />
                 
                 <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-end gap-2 sm:gap-0">
                       <div className="space-y-1">
                          <div className="text-[10px] text-brand-light font-black uppercase tracking-[0.3em]">Auditoría Algorítmica</div>
                          <div className="text-4xl font-black text-white italic tracking-tighter uppercase">XAUUSD M1·M5</div>
                       </div>
                       <div className="sm:text-right">
                          <div className="text-success font-black text-2xl tracking-tighter">100% MT5</div>
                          <div className="text-[10px] text-text-muted uppercase font-bold tracking-widest">Nativo .EX5</div>
                       </div>
                    </div>
                    
                    <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                       <div className="absolute top-0 left-0 h-full bg-brand w-[85%] shadow-[0_0_15px_rgba(139,92,246,0.8)]" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                       <div className="bg-white/[0.03] border border-white/5 p-4 rounded-3xl hover:bg-white/10 transition-colors group/item">
                          <div className="text-[10px] text-white/30 uppercase font-black tracking-widest mb-1 group-hover/item:text-brand-light transition-colors">Estrategia</div>
                          <div className="text-sm font-bold text-white uppercase italic">Precisión M1</div>
                       </div>
                       <div className="bg-white/[0.03] border border-white/5 p-4 rounded-3xl hover:bg-white/10 transition-colors group/item">
                          <div className="text-[10px] text-white/30 uppercase font-black tracking-widest mb-1 group-hover/item:text-success transition-colors">Riesgo</div>
                          <div className="text-sm font-bold text-success uppercase italic">SL Equidad</div>
                       </div>
                    </div>
                    
                    <Link href="/bots" className="relative group/btn block text-center bg-white/5 hover:bg-brand py-5 rounded-3xl transition-all duration-500 font-black text-[10px] uppercase tracking-[0.2em] border border-white/10 hover:border-brand shadow-xl">
                       <span className="relative z-10 text-white">Ver Oferta de Lanzamiento →</span>
                    </Link>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* === SHOWCASE OFICIAL: DISPONIBLES EN DEMO 30 D?AS (BREAKOUT PRO + YANE) === */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-[10px] font-black px-3.5 py-1 rounded-full uppercase tracking-widest">
                ? PRUEBA GRATUITA 30 D?AS EN CUENTA DEMO ? XAUUSD M5
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white uppercase italic tracking-tight">
                Disponibles Ahora en Demo: <span className="text-amber-400">BREAKOUT PRO</span> &amp; <span className="text-emerald-400">YANE</span>
              </h2>
              <p className="text-xs sm:text-sm text-text-muted max-w-2xl mx-auto">
                Actualmente solo est?n abiertas estas 2 versiones <strong>DEMO de 30 d?as</strong> para validaci?n en MetaTrader 5. El resto de algoritmos (como MAIKO PRO ASIAN) y las licencias para cuenta REAL se encuentran en fase de producci?n y auditor?a.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* CARD 1: MAIKO ASIAN BREAKOUT PRO (DEMO 30 D?AS) */}
              <div className="rounded-[2rem] border-2 border-amber-400/45 bg-gradient-to-b from-amber-950/35 via-[#0d111a] to-[#080a10] p-6 sm:p-8 flex flex-col gap-5 shadow-2xl">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[9px] font-black uppercase tracking-widest mb-2">
                      DISPONIBLE ? DEMO 30 D?AS ? 0 REJILLA
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white uppercase italic">MAIKO ASIAN BREAKOUT PRO</h3>
                    <p className="text-xs text-text-muted mt-1">Rupturas limpias de caja asi?tica en Oro (M5). 1 sola operaci?n al d?a, sin rejilla ni martingala, con SL, Break Even y Trailing en el br?ker.</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase shrink-0">XAUUSD M5</span>
                </div>

                <div className="rounded-xl overflow-hidden border border-white/10 bg-black/50 p-1">
                  <img src="/images/backtests/backtest_breakout_pro_curva.png" alt="Backtest 254M Ticks Reales MAIKO ASIAN BREAKOUT PRO" width={1024} height={286} fetchPriority="high" className="w-full h-48 sm:h-56 object-contain rounded-lg" />
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white/[0.03] rounded-xl p-3 border border-white/5">
                    <div className="text-[9px] text-text-muted uppercase font-bold">254M Ticks (100ms)</div>
                    <div className="text-lg font-black text-emerald-400">+219.3%</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-xl p-3 border border-white/5">
                    <div className="text-[9px] text-text-muted uppercase font-bold">Drawdown M?x</div>
                    <div className="text-lg font-black text-amber-400">16.67%</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-xl p-3 border border-white/5">
                    <div className="text-[9px] text-text-muted uppercase font-bold">Monte Carlo</div>
                    <div className="text-lg font-black text-cyan-400">0.00% Ruina</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <Link href="/bots/cmxgk3mhv0000vhvoqao94qeq">
                    <Button className="w-full bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black text-[10px] uppercase tracking-wider py-3 rounded-xl border-none">
                      ?? Probar Demo 30d
                    </Button>
                  </Link>
                  <div className="flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/40 font-bold text-[10px] uppercase tracking-wider py-3 px-2 text-center">
                    ?? Real en Producci?n
                  </div>
                </div>
              </div>

              {/* CARD 2: MAIKO PRO GOLD YANE DEMO v11.35 */}
              <div className="rounded-[2rem] border-2 border-emerald-400/40 bg-gradient-to-b from-emerald-950/40 via-[#0d111a] to-[#080a10] p-6 sm:p-8 flex flex-col gap-5 shadow-2xl">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[9px] font-black uppercase tracking-widest mb-2">
                      DISPONIBLE ? DEMO 30 D?AS GRATIS
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white uppercase italic">MAIKO PRO GOLD YANE v11.35</h3>
                    <p className="text-xs text-text-muted mt-1">Motor cuantitativo propietario en M5 con gesti?n autom?tica de riesgo, filtros estructurales y HUD Pro Manager.</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black uppercase shrink-0">XAUUSD M5</span>
                </div>

                <div className="rounded-xl overflow-hidden border border-white/10 bg-black/50 p-1">
                  <img src="/images/backtests/backtest_2026_curva.png" alt="Backtest MAIKO PRO GOLD YANE 2026" width={1024} height={310} className="w-full h-48 sm:h-56 object-contain rounded-lg" />
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white/[0.03] rounded-xl p-3 border border-white/5">
                    <div className="text-[9px] text-text-muted uppercase font-bold">Modalidad</div>
                    <div className="text-lg font-black text-emerald-400">Solo Demo</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-xl p-3 border border-white/5">
                    <div className="text-[9px] text-text-muted uppercase font-bold">Prueba Gratis</div>
                    <div className="text-lg font-black text-amber-400">30 D?as</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-xl p-3 border border-white/5">
                    <div className="text-[9px] text-text-muted uppercase font-bold">Directo Demo</div>
                    <div className="text-lg font-black text-cyan-400">Activo ?</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <Link href="/bots/cmn9hf8yc0000vhbcq9hbxk0j">
                    <Button className="w-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-[10px] uppercase tracking-wider py-3 rounded-xl border-none">
                      ?? Probar Demo 30d
                    </Button>
                  </Link>
                  <div className="flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/40 font-bold text-[10px] uppercase tracking-wider py-3 px-2 text-center">
                    ?? Real en Producci?n
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* === SECCIÓN CALCULADORA ELIMINADA === */}

        {/* === SECCIÓN COMPARATIVA === */}
        <section className="px-4 py-20 border-t border-white/5">
           <BotComparisonTable />
        </section>

        {/* === SECCIÓN ÚLTIMOS ANÁLISIS === */}
        <section className="px-4 py-24 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
           
           <div className="max-w-7xl mx-auto relative z-10">
              <div className="text-center mb-16 space-y-4">
                 <h2 className="text-3xl sm:text-5xl font-black text-white italic tracking-tighter uppercase leading-none">
                    Últimos <span className="text-brand-light">Análisis</span>
                 </h2>
                 <p className="text-text-muted max-w-2xl mx-auto font-light lg:text-lg">
                    Mantente al día con las últimas estrategias y estados del mercado. Análisis técnico institucional a tu alcance.
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {ARTICLES.slice(0, 3).map((article, j) => (
                    <Link href={`/articulos/${article.slug}`} key={j} className="group">
                       <div className="glass-card border border-white/5 rounded-[2.5rem] p-8 h-full flex flex-col space-y-6 hover:border-brand/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/20 bg-white/[0.02]">
                          <div className="space-y-2">
                             <span className="text-[10px] font-black text-brand-light uppercase tracking-[0.2em]">{article.category}</span>
                             <h3 className="text-xl font-black text-white group-hover:text-brand-light transition-colors leading-tight italic uppercase tracking-tight">{article.title}</h3>
                          </div>
                          <p className="text-text-muted text-sm line-clamp-3 font-light leading-relaxed flex-grow">
                             {article.excerpt}
                          </p>
                          <div className="flex items-center justify-between pt-6 border-t border-white/5">
                             <span className="text-[10px] text-text-muted font-bold uppercase tracking-widest">⏱ {article.readTime}</span>
                             <span className="text-[10px] text-brand-light font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform">Leer Más →</span>
                          </div>
                       </div>
                    </Link>
                 ))}
              </div>

              <div className="mt-16 text-center">
                 <Link href="/articulos">
                    <Button variant="outline" className="border-white/10 text-white/60 hover:text-white px-10 rounded-full text-xs font-black uppercase tracking-widest">
                       Ver Todos los Artículos
                    </Button>
                 </Link>
              </div>
           </div>
        </section>

        <LiveSalesPopup />
      </main>
    </div>
  );
}
