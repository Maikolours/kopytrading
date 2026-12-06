import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Lanzamiento Oficial de Navidad · YANE v11.35 & ASIAN v1 | KopyTrading",
    description:
        "Ya disponibles las versiones REALES y DEMO de MAIKO PRO GOLD YANE v11.35 (XAUUSD M5) y MAIKO PRO ASIAN v1 (XAUUSD M1). Oferta especial de Navidad: 150€ (antes 299€) o prueba gratis 7 días en Demo.",
    openGraph: {
        title: "🎄 Lanzamiento Oficial de Navidad | KopyTrading",
        description:
            "Prueba gratis 7 días en Demo o consigue tu Licencia Real con 50% de descuento navideño (150€ en lugar de 299€).",
        url: "https://www.kopytrading.com/lanzamiento",
        siteName: "KopyTrading",
        type: "website",
        images: [{ url: "https://www.kopytrading.com/og-image.png", alt: "KopyTrading Lanzamiento Oficial" }],
    },
};

export default function LanzamientoPage() {
    return (
        <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#050510] text-white relative overflow-hidden">
            {/* Ambient Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-500/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />

            <div className="max-w-5xl mx-auto relative z-10 space-y-12">
                {/* HERO */}
                <section className="text-center space-y-5">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-200 text-[11px] font-black uppercase tracking-[0.2em] shadow-lg animate-pulse">
                        <span>🎄 OFERTA ESPECIAL DE NAVIDAD · -50% DTO</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tight leading-[1.05]">
                        Ya Están Disponibles Nuestros{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-emerald-300">
                            2 Algoritmos Oficiales
                        </span>
                    </h1>

                    <p className="text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
                        Después de muchos meses de trabajo, pruebas rigurosas y auditorías cuantitativas sobre datos reales de mercado, lanzamos oficialmente las versiones{" "}
                        <strong className="text-white">REALES</strong> y <strong className="text-emerald-300">DEMO (7 días gratis)</strong> de{" "}
                        <strong className="text-amber-300">MAIKO PRO GOLD YANE v11.35</strong> y{" "}
                        <strong className="text-cyan-300">MAIKO PRO ASIAN v1</strong> para MetaTrader 5.
                    </p>

                    {/* CTA Rápido Superior */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
                        <Link
                            href="/vip/lanzamiento"
                            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 text-slate-950 font-black uppercase tracking-wider text-xs sm:text-sm shadow-xl shadow-emerald-500/25 hover:brightness-110 transition-all text-center"
                        >
                            🎁 Descargar GRATIS 7 Días en Demo →
                        </Link>
                        <Link
                            href="/resultados"
                            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-black uppercase tracking-wider text-xs sm:text-sm transition-all text-center"
                        >
                            📊 Ver Auditorías Completas
                        </Link>
                    </div>
                </section>

                {/* BANNER PRECIO NAVIDAD */}
                <section className="rounded-3xl border-2 border-amber-400/60 bg-gradient-to-r from-amber-950/50 via-[#1a1204] to-rose-950/40 p-6 sm:p-8 text-center shadow-2xl space-y-3">
                    <div className="text-xs font-black uppercase tracking-[0.25em] text-amber-300">
                        ⏳ Promoción Limitada de Navidad
                    </div>
                    <div className="flex flex-wrap items-baseline justify-center gap-3">
                        <span className="text-xl sm:text-2xl font-bold text-slate-400 line-through decoration-rose-400 decoration-2">
                            299€
                        </span>
                        <span className="text-4xl sm:text-6xl font-black italic text-amber-300 tracking-tighter">
                            150€
                        </span>
                        <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-emerald-300">
                            por Licencia Real
                        </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
                        Durante estas Navidades puedes conseguir cualquiera de las versiones <strong className="text-white">REALES</strong> a mitad de precio.{" "}
                        <strong className="text-amber-200">Al finalizar la campaña navideña volverán a su precio oficial de 299€.</strong>{" "}
                        Y si prefieres verlos operar primero sin riesgo, tienes <strong className="text-emerald-300">7 días de Demo GRATIS</strong>.
                    </p>
                </section>

                {/* FICHAS TÉCNICAS DE LOS 2 BOTS */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* BOT 1: YANE */}
                    <div className="rounded-[2rem] border-2 border-amber-400/50 bg-gradient-to-b from-amber-950/35 via-[#0e0c14] to-[#08080e] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-2xl">
                        <div className="space-y-5">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase tracking-widest mb-2">
                                        Precisión Intradía · MT5
                                    </span>
                                    <h2 className="text-2xl sm:text-3xl font-black uppercase italic text-white leading-tight">
                                        MAIKO PRO GOLD YANE v11.35
                                    </h2>
                                </div>
                                <span className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black shrink-0">
                                    XAUUSD · M5
                                </span>
                            </div>

                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                Diseñado para operar el Oro con máxima selectividad y disciplina automática. Trabaja en gráfico de <strong>M5</strong> con gestión dinámica de posiciones, protección automática de capital, control horario (sin riesgo de fin de semana) y panel de control remoto desde tu móvil o PC.
                            </p>

                            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 p-1">
                                <img
                                    src="/images/backtests/backtest_2026_curva.png"
                                    alt="Curva Auditada MAIKO PRO GOLD YANE v11.35"
                                    width={1024}
                                    height={310}
                                    className="w-full h-44 sm:h-48 object-contain rounded-xl"
                                />
                            </div>

                            {/* Ficha técnica limpia */}
                            <div className="grid grid-cols-2 gap-3 text-xs">
                                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                                    <div className="text-[10px] text-slate-400 uppercase font-bold">Activo / Temporalidad</div>
                                    <div className="font-black text-white mt-0.5">Oro (XAUUSD) · M5</div>
                                </div>
                                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                                    <div className="text-[10px] text-slate-400 uppercase font-bold">Capital Inicial Sugerido</div>
                                    <div className="font-black text-emerald-300 mt-0.5">Desde $1.000 (o Demo)</div>
                                </div>
                                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                                    <div className="text-[10px] text-slate-400 uppercase font-bold">Profit Factor Auditado</div>
                                    <div className="font-black text-amber-300 mt-0.5">3.98 (L–J) / 3.12 (10m)</div>
                                </div>
                                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                                    <div className="text-[10px] text-slate-400 uppercase font-bold">Monte Carlo (2.000 sims)</div>
                                    <div className="font-black text-cyan-300 mt-0.5">0.00% Riesgo de Ruina</div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2.5 pt-2">
                            <Link
                                href="/vip/lanzamiento"
                                className="block w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 text-slate-950 font-black text-xs uppercase tracking-wider text-center hover:brightness-110 transition-all shadow-lg"
                            >
                                🎁 Descargar GRATIS 7 Días Demo
                            </Link>
                            <Link
                                href="/checkout/cmn9hf9440001vhbclffx9no6"
                                className="block w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider text-center hover:brightness-110 transition-all shadow-lg"
                            >
                                🏆 Comprar YANE REAL (150€ · Oferta Navidad) →
                            </Link>
                        </div>
                    </div>

                    {/* BOT 2: ASIAN */}
                    <div className="rounded-[2rem] border-2 border-cyan-400/50 bg-gradient-to-b from-cyan-950/35 via-[#0c1018] to-[#08080e] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-2xl">
                        <div className="space-y-5">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-[10px] font-black uppercase tracking-widest mb-2">
                                        2 Años Auditados (2025–2026) · MT5
                                    </span>
                                    <h2 className="text-2xl sm:text-3xl font-black uppercase italic text-white leading-tight">
                                        MAIKO PRO ASIAN v1
                                    </h2>
                                </div>
                                <span className="px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-black shrink-0">
                                    XAUUSD · M1
                                </span>
                            </div>

                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                Motor algorítmico de alta frecuencia en <strong>M1</strong> diseñado para aprovechar la sesión asiática (y con Modo Día opcional). Incorpora protección automática de capital, pausa inteligente de seguridad, meta diaria configurable e historial visual exportable en el propio gráfico.
                            </p>

                            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 p-1">
                                <img
                                    src="/images/backtests/backtest_asian_2y_curva.png"
                                    alt="Curva Auditada 2 Años MAIKO PRO ASIAN v1"
                                    width={1024}
                                    height={286}
                                    className="w-full h-44 sm:h-48 object-contain rounded-xl"
                                />
                            </div>

                            {/* Ficha técnica limpia */}
                            <div className="grid grid-cols-2 gap-3 text-xs">
                                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                                    <div className="text-[10px] text-slate-400 uppercase font-bold">Activo / Temporalidad</div>
                                    <div className="font-black text-white mt-0.5">Oro (XAUUSD) · M1</div>
                                </div>
                                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                                    <div className="text-[10px] text-slate-400 uppercase font-bold">Capital Inicial Sugerido</div>
                                    <div className="font-black text-emerald-300 mt-0.5">Desde $1.000 (o Demo)</div>
                                </div>
                                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                                    <div className="text-[10px] text-slate-400 uppercase font-bold">Auditoría 2 Años (desde $1K)</div>
                                    <div className="font-black text-emerald-400 mt-0.5">+$25.485 Asia / +$70.374 Día</div>
                                </div>
                                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                                    <div className="text-[10px] text-slate-400 uppercase font-bold">Monte Carlo (2.000 sims)</div>
                                    <div className="font-black text-cyan-300 mt-0.5">0.00% Riesgo de Ruina</div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2.5 pt-2">
                            <Link
                                href="/vip/lanzamiento"
                                className="block w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider text-center hover:brightness-110 transition-all shadow-lg"
                            >
                                🎁 Descargar GRATIS 7 Días Demo
                            </Link>
                            <Link
                                href="/checkout/cmx7mhb6f0001vhx4dyhx8e4a"
                                className="block w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider text-center hover:brightness-110 transition-all shadow-lg"
                            >
                                🏆 Comprar ASIAN REAL (150€ · Oferta Navidad) →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* QUÉ INCLUYE TU ACCESO */}
                <section className="glass-card rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10 space-y-6">
                    <h3 className="text-xl sm:text-2xl font-black uppercase italic text-center text-white">
                        Todo lo que Incluye tu Acceso en KopyTrading
                    </h3>
                    <div className="grid sm:grid-cols-3 gap-4 text-center text-xs sm:text-sm">
                        <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                            <div className="text-2xl">📲</div>
                            <div className="font-black text-white uppercase">Control Remoto 24/7</div>
                            <p className="text-slate-400 text-xs">Enciende, pausa o supervisa el estado de tus bots en tiempo real desde tu panel web o móvil.</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                            <div className="text-2xl">📖</div>
                            <div className="font-black text-white uppercase">Manual + Soporte</div>
                            <p className="text-slate-400 text-xs">Guía paso a paso para instalar en MetaTrader 5 en 5 minutos, sin configuraciones complejas.</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                            <div className="text-2xl">🔄</div>
                            <div className="font-black text-white uppercase">Actualizaciones Incluidas</div>
                            <p className="text-slate-400 text-xs">Recibe aviso automático en tu panel cada vez que publiquemos una mejora del algoritmo.</p>
                        </div>
                    </div>
                </section>

                {/* AVISO DE RIESGO */}
                <p className="text-[11px] text-center text-slate-500 max-w-3xl mx-auto leading-relaxed">
                    ⚠️ <strong>Aviso de Riesgo:</strong> El trading algorítmico en mercados financieros (Oro / XAUUSD y Forex) conlleva un alto nivel de riesgo y puede no ser adecuado para todos los inversores. Los resultados de auditorías históricas y simulaciones no garantizan rendimientos futuros. Opera siempre de forma responsable y comienza probando en cuenta DEMO.
                </p>
            </div>
        </main>
    );
}
