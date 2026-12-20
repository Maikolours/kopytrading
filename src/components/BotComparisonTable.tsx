"use client";

import Link from "next/link";

const BOTS_DATA = [
    {
        id: "breakout-pro",
        href: "/bots/cmxgk3mhv0000vhvoqao94qeq",
        name: "MAIKO ASIAN BREAKOUT PRO",
        pair: "XAU/USD",
        timeframe: "M5",
        risk: "Bajo · 0 Rejilla",
        minCapital: "$1,000 (Demo)",
        frequency: "1 Operación / Día",
        audit: "254M Ticks (+297.2%)",
        features: [true, true, true, true, true],
        image: "/images/maiko-breakout-pro.jpg",
        color: "from-amber-400 to-yellow-500",
        price: "Gratis · Demo 30 Días",
        popular: true
    },
    {
        id: "yane-demo",
        href: "/bots/cmn9hf8yc0000vhbcq9hbxk0j",
        name: "MAIKO PRO GOLD YANE v11.35",
        pair: "XAU/USD",
        timeframe: "M5",
        risk: "Controlado",
        minCapital: "$1,000 (Demo)",
        frequency: "Precisión M5",
        audit: "Demo Activa en Vivo",
        features: [true, true, true, true, true],
        image: "/images/maiko-yane-pro.jpg",
        color: "from-emerald-400 to-teal-500",
        price: "Gratis · Demo 30 Días",
        popular: false
    }
];

const FEATURE_LABELS = [
    "Gestión de Riesgo Automática",
    "Break Even y Trailing en Bróker",
    "Filtros de Horario y Tendencia",
    "Panel HUD Ejecutivo + Historial",
    "Dashboard Web Online 24/7"
];

export function BotComparisonTable() {
    return (
        <div className="w-full max-w-5xl mx-auto relative overflow-guard">
            <div className="text-center mb-10 space-y-2">
                <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-400/30 text-amber-300 text-[10px] font-black px-3.5 py-1 rounded-full uppercase tracking-widest">
                    COMPARATIVA OFICIAL · MOTORES ACTIVOS
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-white uppercase italic tracking-tight">
                    Compara Nuestros <span className="text-amber-400">2 Algoritmos Activos</span>
                </h2>
            </div>

            <div className="w-full overflow-x-auto pb-6 custom-scrollbar">
                <div className="min-w-[600px] w-full glass-card border border-white/10 rounded-2xl overflow-hidden bg-bg-dark">
                    {/* Encabezado */}
                    <div className="grid grid-cols-3 border-b border-white/10 bg-white/5">
                        <div className="p-4 sm:p-6 text-left m-auto w-full sticky left-0 z-20 bg-[#0a0a0a]/95 backdrop-blur-md border-r border-white/10">
                            <h3 className="text-white font-bold text-lg mb-1">Elige tu Bot</h3>
                            <p className="text-xs text-text-muted">Compara características</p>
                        </div>

                        {BOTS_DATA.map((bot) => (
                            <div key={bot.id} className={`p-4 sm:p-6 text-center border-l border-white/5 relative ${bot.popular ? "bg-amber-500/5" : ""}`}>
                                {bot.popular && (
                                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500"></div>
                                )}
                                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${bot.color} flex items-center justify-center shadow-lg mb-3 overflow-hidden border-2 border-white/15 relative`}>
                                    <img src={bot.image} alt={bot.name} className="w-full h-full object-cover object-top" width={128} height={128} loading="lazy" />
                                </div>
                                <p className="font-bold text-white text-sm sm:text-base leading-tight mb-1">{bot.name}</p>
                                <p className="text-xs text-amber-300 font-mono bg-white/5 inline-block px-2 py-0.5 rounded uppercase">{bot.pair} · {bot.timeframe}</p>
                            </div>
                        ))}
                    </div>

                    {/* Filas de Datos */}
                    <div className="divide-y divide-white/5">
                        <div className="grid grid-cols-3 hover:bg-white/[0.02] transition-colors">
                            <div className="p-4 text-sm font-semibold text-text-muted flex items-center sticky left-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-md border-r border-white/10">Perfil de Riesgo</div>
                            {BOTS_DATA.map((bot) => (
                                <div key={bot.id} className={`p-4 text-sm font-bold text-center border-l border-white/5 flex items-center justify-center ${bot.popular ? "bg-amber-500/[0.03]" : ""}`}>
                                    <span className="px-2.5 py-1 rounded-md text-xs bg-emerald-500/15 text-emerald-300">
                                        {bot.risk}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-3 hover:bg-white/[0.02] transition-colors">
                            <div className="p-4 text-sm font-semibold text-text-muted flex items-center sticky left-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-md border-r border-white/10">Capital Sugerido</div>
                            {BOTS_DATA.map((bot) => (
                                <div key={bot.id} className={`p-4 text-sm font-bold text-white text-center border-l border-white/5 flex items-center justify-center ${bot.popular ? "bg-amber-500/[0.03]" : ""}`}>
                                    {bot.minCapital}
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-3 hover:bg-white/[0.02] transition-colors">
                            <div className="p-4 text-sm font-semibold text-text-muted flex items-center sticky left-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-md border-r border-white/10">Temporalidad Gráfico</div>
                            {BOTS_DATA.map((bot) => (
                                <div key={bot.id} className={`p-4 text-sm font-bold text-white text-center border-l border-white/5 flex items-center justify-center ${bot.popular ? "bg-amber-500/[0.03]" : ""}`}>
                                    {bot.timeframe}
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-3 hover:bg-white/[0.02] transition-colors">
                            <div className="p-4 text-sm font-semibold text-text-muted flex items-center sticky left-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-md border-r border-white/10">Operativa</div>
                            {BOTS_DATA.map((bot) => (
                                <div key={bot.id} className={`p-4 text-xs font-semibold text-slate-200 text-center border-l border-white/5 flex items-center justify-center ${bot.popular ? "bg-amber-500/[0.03]" : ""}`}>
                                    {bot.frequency}
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-3 hover:bg-white/[0.02] transition-colors">
                            <div className="p-4 text-sm font-semibold text-text-muted flex items-center sticky left-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-md border-r border-white/10">Auditoría / Estado</div>
                            {BOTS_DATA.map((bot) => (
                                <div key={bot.id} className={`p-4 text-xs font-bold text-emerald-400 text-center border-l border-white/5 flex items-center justify-center ${bot.popular ? "bg-amber-500/[0.03]" : ""}`}>
                                    {bot.audit}
                                </div>
                            ))}
                        </div>

                        {FEATURE_LABELS.map((label, fIndex) => (
                            <div key={fIndex} className="grid grid-cols-3 hover:bg-white/[0.02] transition-colors">
                                <div className="p-4 text-sm font-semibold text-text-muted flex items-center sticky left-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-md border-r border-white/10">{label}</div>
                                {BOTS_DATA.map((bot) => (
                                    <div key={bot.id} className={`p-4 text-center border-l border-white/5 flex items-center justify-center ${bot.popular ? "bg-amber-500/[0.03]" : ""}`}>
                                        {bot.features[fIndex] ? (
                                            <span className="text-emerald-400 text-xl drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]">✓</span>
                                        ) : (
                                            <span className="text-text-muted/30 text-sm">--</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}

                        {/* Fila Modalidad / Botones */}
                        <div className="grid grid-cols-3 bg-white/5">
                            <div className="p-6 text-sm font-bold text-white flex items-center justify-start sticky left-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-md border-r border-white/10">Acceso Actual</div>
                            {BOTS_DATA.map((bot) => (
                                <div key={bot.id} className={`p-6 text-center border-l border-white/5 flex flex-col justify-end gap-3 ${bot.popular ? "bg-amber-500/10" : ""}`}>
                                    <div className="text-sm sm:text-base font-black text-emerald-400 uppercase">{bot.price}</div>
                                    <Link href={bot.href} className={`w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all border ${bot.popular ? "bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 border-transparent hover:brightness-110" : "bg-emerald-500/20 text-emerald-300 border-emerald-400/40 hover:bg-emerald-500/30"}`}>
                                        Ver Ficha y Activar →
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
