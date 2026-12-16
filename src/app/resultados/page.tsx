import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Auditoría Oficial MAIKO ASIAN BREAKOUT PRO (254M Ticks Reales) | KopyTrading",
    description: "Transparencia matemática absoluta: Auditoría cuantitativa oficial de MAIKO ASIAN BREAKOUT PRO sobre 254 millones de ticks reales (100 ms) en XAUUSD M5 (+297.2%, DD 16.26%, Sharpe 9.11) y simulación Monte Carlo de 5.000 escenarios.",
    alternates: {
        canonical: "https://www.kopytrading.com/resultados",
    },
};

export default function ResultadosPage() {
    return (
        <div className="min-h-screen pt-24 md:pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#050505]">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/5 blur-[160px] rounded-full pointer-events-none -mr-40 -mt-20 opacity-60" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[140px] rounded-full pointer-events-none opacity-40" />

            <div className="max-w-5xl mx-auto relative z-10 space-y-10">
                <div>
                    <Link href="/" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-text-muted hover:text-white transition-all">
                        ← Volver al inicio
                    </Link>
                </div>

                {/* HERO */}
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-black uppercase tracking-[0.2em]">
                        <span>⚡ AUDITORÍA CUANTITATIVA 100% TICKS REALES · XAUUSD M5</span>
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight">
                        AUDITORÍA OFICIAL, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400">BACKTEST &amp; MONTE CARLO</span>
                    </h1>
                    <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
                        En KopyTrading <strong className="text-white">solo publicamos auditorías ejecutadas al 100% sobre ticks reales</strong> con latencia real de bróker (<strong className="text-amber-300">100 ms</strong>). Aquí tienes los resultados íntegros de <strong className="text-amber-400">MAIKO ASIAN BREAKOUT PRO</strong> (0 rejilla, 1 operación/día).
                    </p>
                </div>

                {/* KPI SUMMARY */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5 text-center">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Beneficio Neto (2 Años)</div>
                        <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1">+$2.971,79</div>
                        <div className="text-[11px] text-slate-400 mt-1">$1.000 → $3.972 (+297.2%)</div>
                    </div>
                    <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-5 text-center">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Drawdown Máx. Equidad</div>
                        <div className="text-2xl sm:text-3xl font-black text-amber-300 mt-1">16.26%</div>
                        <div className="text-[11px] text-slate-400 mt-1">Relativo: 16.74% ($410)</div>
                    </div>
                    <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-5 text-center">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ratio de Sharpe</div>
                        <div className="text-2xl sm:text-3xl font-black text-cyan-300 mt-1">9.11</div>
                        <div className="text-[11px] text-slate-400 mt-1">Recuperación: 4.55x</div>
                    </div>
                    <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-5 text-center">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Monte Carlo (5.000)</div>
                        <div className="text-2xl sm:text-3xl font-black text-purple-300 mt-1">0.00% Ruina</div>
                        <div className="text-[11px] text-slate-400 mt-1">99.86% prob. positivo</div>
                    </div>
                </div>

                {/* AUDITORÍA COMPLETA BREAKOUT PRO */}
                <section className="rounded-3xl border border-amber-500/25 bg-[#0b0e17] p-6 sm:p-10 space-y-8 shadow-2xl">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-5">
                        <div>
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-400">AUDITORÍA OFICIAL · XAUUSD M5 · 0 REJILLA</div>
                            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight mt-1">
                                MAIKO ASIAN BREAKOUT PRO (2025–2026)
                            </h2>
                        </div>
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[10px] font-black uppercase tracking-widest self-start sm:self-auto">
                            ✓ 254.014.525 Ticks Reales · 100 ms
                        </span>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                                <span>📈 Curva de Balance y Patrimonio (Enero 2025 – Noviembre 2026)</span>
                                <span className="text-emerald-400 font-black">+297.2% Neto</span>
                            </div>
                            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 p-1">
                                <img
                                    src="/images/backtests/backtest_breakout_pro_curva.png"
                                    alt="Curva de Balance MAIKO ASIAN BREAKOUT PRO 2025-2026"
                                    className="w-full h-auto rounded-xl"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                                <span>📊 Informe Oficial Strategy Tester MT5 (100% Calidad · 379 Operaciones)</span>
                                <span className="text-amber-300 font-black">65.44% Acierto · PF 1.39</span>
                            </div>
                            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 p-1">
                                <img
                                    src="/images/backtests/backtest_breakout_pro_informe.png"
                                    alt="Informe MT5 MAIKO ASIAN BREAKOUT PRO 254M ticks reales"
                                    className="w-full h-auto rounded-xl"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                                <span>🎲 Simulación Monte Carlo (5.000 Iteraciones Bootstrap)</span>
                                <span className="text-cyan-300 font-black">Riesgo de Ruina: 0.00%</span>
                            </div>
                            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50 p-1">
                                <img
                                    src="/images/backtests/backtest_breakout_pro_montecarlo.png"
                                    alt="Monte Carlo 5.000 simulaciones MAIKO ASIAN BREAKOUT PRO"
                                    className="w-full h-auto rounded-xl"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Link
                            href="/demo-vip"
                            className="w-full sm:w-auto text-center px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-black uppercase tracking-wider text-xs hover:brightness-110 transition-all shadow-lg shadow-amber-500/20"
                        >
                            🎁 Probar Gratis 30 Días en Cuenta DEMO
                        </Link>
                        <Link
                            href="/bots/cmxgk3mhv0000vhvoqao94qeq"
                            className="w-full sm:w-auto text-center px-8 py-4 rounded-xl border border-white/15 bg-white/5 text-white font-black uppercase tracking-wider text-xs hover:bg-white/10 transition-all"
                        >
                            Ver Ficha Completa del Bot →
                        </Link>
                    </div>
                </section>

                {/* TRANSPARENCIA OTROS MOTORES */}
                <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-3">
                    <h3 className="text-sm font-black uppercase tracking-widest text-emerald-400">
                        🛡️ Compromiso de Transparencia sobre Otros Algoritmos
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                        Motores como <strong className="text-white">MAIKO PRO GOLD YANE v11.35</strong> (disponible en prueba DEMO gratuita de 30 días) y <strong className="text-white">MAIKO PRO ASIAN</strong> (en laboratorio/producción) no muestran aquí resultados antiguos en OHLC de 1 minuto. Solo incorporamos una auditoría oficial en esta página cuando el algoritmo supera el protocolo completo de <strong className="text-white">100% ticks reales con latencia real</strong>.
                    </p>
                    <p className="text-[11px] text-slate-500 italic pt-1">
                        Aviso de riesgo: El trading algorítmico en CFDs y Oro (XAUUSD) conlleva un alto nivel de riesgo. Los resultados de pruebas históricas en ticks reales o simulaciones Monte Carlo no garantizan rendimientos futuros.
                    </p>
                </section>
            </div>
        </div>
    );
}
