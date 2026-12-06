import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Auditoría Cuantitativa ASIAN v1 & GOLD YANE v11.35 | KopyTrading",
    description: "Transparencia matemática: Auditoría cuantitativa oficial de MAIKO PRO ASIAN v1 (2 años en XAUUSD M1, +$25.485, Monte Carlo 2.000 sims) y MAIKO PRO GOLD YANE v11.35.",
    alternates: {
        canonical: "https://www.kopytrading.com/resultados",
    },
};

const ASIAN_MONTHLY_2026 = [
    { mes: "Enero 2026", trades: 386, wl: "323 / 63", wr: "83.68%", chains: "88.24%", pnl: "+$1.341,50", pos: true },
    { mes: "Febrero 2026", trades: 578, wl: "507 / 71", wr: "87.72%", chains: "92.29%", pnl: "+$5.362,64", pos: true },
    { mes: "Marzo 2026", trades: 673, wl: "588 / 85", wr: "87.37%", chains: "92.96%", pnl: "+$4.476,10", pos: true },
    { mes: "Abril 2026", trades: 473, wl: "392 / 81", wr: "82.88%", chains: "88.80%", pnl: "+$2.451,92", pos: true },
    { mes: "Mayo 2026", trades: 345, wl: "274 / 71", wr: "79.42%", chains: "86.74%", pnl: "+$873,04", pos: true },
    { mes: "Junio 2026", trades: 466, wl: "387 / 79", wr: "83.05%", chains: "88.65%", pnl: "+$1.670,40", pos: true },
    { mes: "Julio 2026", trades: 297, wl: "255 / 42", wr: "85.86%", chains: "93.22%", pnl: "+$633,84", pos: true },
    { mes: "Agosto 2026", trades: 472, wl: "383 / 89", wr: "81.14%", chains: "87.50%", pnl: "+$1.079,00", pos: true },
    { mes: "Septiembre 2026", trades: 340, wl: "294 / 46", wr: "86.47%", chains: "91.79%", pnl: "+$1.288,38", pos: true },
    { mes: "Octubre 2026", trades: 331, wl: "257 / 74", wr: "77.64%", chains: "87.40%", pnl: "+$231,06", pos: true },
    { mes: "Noviembre 2026", trades: 250, wl: "181 / 69", wr: "72.40%", chains: "84.44%", pnl: "-$259,88", pos: false },
];

export default function ResultadosPage() {
    return (
        <div className="min-h-screen pt-24 md:pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#050505]">
            {/* Background Aesthetic Blur */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/5 blur-[160px] rounded-full pointer-events-none -mr-40 -mt-20 opacity-60" />
            <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-amber-500/5 blur-[140px] rounded-full pointer-events-none -ml-20 opacity-40" />
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 blur-[160px] rounded-full pointer-events-none opacity-40" />

            <div className="max-w-6xl mx-auto relative z-10">

                {/* Back to Home Link */}
                <div className="mb-5">
                    <Link href="/" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-text-muted hover:text-white transition-all group">
                        <span className="group-hover:-translate-x-1 transition-transform">←</span> Volver al inicio
                    </Link>
                </div>

                {/* Compact Header */}
                <div className="text-center max-w-3xl mx-auto mb-10">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 text-[10px] font-black uppercase tracking-[0.18em] mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                        <span>AUDITORÍA CUANTITATIVA INSTITUCIONAL · XAUUSD M1 &amp; M5</span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase italic tracking-tight mb-3 leading-tight">
                        Auditoría Oficial, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-amber-300 to-amber-500">Backtests & Resultados</span>
                    </h1>

                    <p className="text-slate-300 text-xs sm:text-sm font-light max-w-2xl mx-auto leading-relaxed mb-6">
                        Transparencia matemática absoluta: Análisis cuantitativo de <strong className="text-cyan-300 font-semibold">MAIKO PRO ASIAN v1 (M1)</strong> y <strong className="text-amber-300 font-semibold">MAIKO PRO GOLD YANE v11.35 (M5)</strong> sobre ticks reales de alta resolución en XAUUSD, simulación Monte Carlo de 2.000 escenarios, pruebas de estrés y comprobantes de la comunidad.
                    </p>

                    {/* Quick Section Selector Pills */}
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                        <a
                            href="#auditoria-asian"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-xs font-black uppercase tracking-wider transition-all"
                        >
                            <span>🌙 Auditoría MAIKO PRO ASIAN v1</span>
                        </a>
                        <a
                            href="#auditoria-yane"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-black uppercase tracking-wider transition-all"
                        >
                            <span>⚡ Auditoría MAIKO PRO GOLD YANE v11.35</span>
                        </a>
                        <a
                            href="#comunidad"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 text-xs font-bold uppercase tracking-wider transition-all"
                        >
                            <span>👥 Muro Comunidad</span>
                        </a>
                    </div>
                </div>

                {/* ===================================================================== */}
                {/* BLOQUE 1: AUDITORÍA COMPLETA MAIKO PRO ASIAN v1 (2 AÑOS 2025-2026)     */}
                {/* ===================================================================== */}
                <section id="auditoria-asian" className="scroll-mt-24 mb-20">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-cyan-500/20">
                        <div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400">AUDITORÍA 01 · SESIÓN ASIÁTICA (02:00–10:00) · XAUUSD M1</span>
                            <h2 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                MAIKO PRO ASIAN v1 — Auditoría 2 Años (2025–2026)
                            </h2>
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-wider shrink-0">
                            ✓ 99% Calidad · 2.672.054 Ticks Reales
                        </div>
                    </div>

                    {/* 4 KPI Top Cards — ASIAN */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
                        <div className="glass-card p-4 sm:p-5 border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-black/40 to-transparent rounded-2xl">
                            <div className="text-[10px] text-cyan-400 font-black uppercase tracking-wider mb-1">Beneficio Neto (2 Años)</div>
                            <div className="text-xl sm:text-2xl font-black text-white italic tracking-tight mb-0.5">+$25.485,32</div>
                            <div className="text-[11px] text-emerald-400 font-bold">+2.548% ROI (Depósito: $1.000)</div>
                        </div>

                        <div className="glass-card p-4 sm:p-5 border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-black/40 to-transparent rounded-2xl">
                            <div className="text-[10px] text-emerald-400 font-black uppercase tracking-wider mb-1">Cadenas Positivas</div>
                            <div className="text-xl sm:text-2xl font-black text-white italic tracking-tight mb-0.5">89.08%</div>
                            <div className="text-[11px] text-slate-300 font-light">5.150 / 5.781 cadenas (82.5% órdenes)</div>
                        </div>

                        <div className="glass-card p-4 sm:p-5 border border-blue-500/30 bg-gradient-to-br from-blue-500/10 via-black/40 to-transparent rounded-2xl">
                            <div className="text-[10px] text-blue-400 font-black uppercase tracking-wider mb-1">DD Máx / Recuperación</div>
                            <div className="text-xl sm:text-2xl font-black text-white italic tracking-tight mb-0.5">3.19% · 29.66x</div>
                            <div className="text-[11px] text-slate-300 font-light">SL 10% + Techo duro $400</div>
                        </div>

                        <div className="glass-card p-4 sm:p-5 border border-purple-500/30 bg-gradient-to-br from-purple-500/10 via-black/40 to-transparent rounded-2xl">
                            <div className="text-[10px] text-purple-400 font-black uppercase tracking-wider mb-1">Riesgo Ruina (Monte Carlo)</div>
                            <div className="text-xl sm:text-2xl font-black text-white italic tracking-tight mb-0.5">0.00%</div>
                            <div className="text-[11px] text-purple-300 font-bold">2.000 / 2.000 escenarios en verde</div>
                        </div>
                    </div>

                    {/* ASIAN PILAR 1: CURVA 2 AÑOS */}
                    <div className="glass-card p-5 sm:p-7 border border-cyan-500/20 rounded-2xl mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/5">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-cyan-400">ASIAN · Pilar 01 · Comportamiento de Capital</span>
                                <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    Curva de Crecimiento Oficial 2 Años (2025–2026)
                                </h3>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[11px] font-black uppercase tracking-wider shrink-0">
                                LR Correlation: 0.984 · Sharpe: 26.80
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed max-w-4xl mb-5">
                            Curva de equidad generada en <strong className="text-white font-medium">MetaTrader 5</strong> desde el <strong className="text-cyan-300 font-medium">01/01/2025 hasta el 20/11/2026</strong> en <strong className="text-white font-medium">XAUUSD (M1)</strong> con lote base fijo <code className="text-cyan-300 bg-black/50 px-1.5 py-0.5 rounded text-[11px]">0.02</code>, operando exclusivamente el rango de liquidez asiática (<strong className="text-white font-medium">02:00 a 10:00</strong>) con tiempo medio por operación de solo <strong className="text-emerald-400 font-medium">10 min 29 seg</strong>.
                        </p>

                        <div className="rounded-xl overflow-hidden border border-cyan-500/30 bg-black/80 p-2 shadow-xl mb-6">
                            <a href="/images/backtests/backtest_asian_2y_curva.png" target="_blank" rel="noopener noreferrer" title="Clic para ampliar en alta resolución" className="block cursor-zoom-in">
                                <img
                                    src="/images/backtests/backtest_asian_2y_curva.png"
                                    alt="Curva de Balance y Patrimonio MAIKO PRO ASIAN v1 2 Años"
                                    className="w-full h-auto rounded-lg object-contain hover:scale-[1.006] transition-transform duration-300"
                                />
                            </a>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-white/5">
                            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                                <h4 className="text-[11px] font-black text-cyan-400 uppercase tracking-wider mb-1.5">1. Motor Cuantitativo Propietario M1</h4>
                                <p className="text-xs text-text-muted font-light leading-relaxed">
                                    Identifica desequilibrios rápidos de liquidez en el Oro mediante algoritmos propietarios de alta precisión, ejecutando salidas limpias en pocos minutos.
                                </p>
                            </div>
                            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                                <h4 className="text-[11px] font-black text-cyan-400 uppercase tracking-wider mb-1.5">2. Horario Blindado 02:00–10:00</h4>
                                <p className="text-xs text-text-muted font-light leading-relaxed">
                                    Al desactivar nuevas entradas antes de la apertura de Londres/NY, evita las noticias de alto impacto y los latigazos verticales de la sesión americana.
                                </p>
                            </div>
                            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                                <h4 className="text-[11px] font-black text-cyan-400 uppercase tracking-wider mb-1.5">3. Doble Escudo SL (10% / $400)</h4>
                                <p className="text-xs text-text-muted font-light leading-relaxed">
                                    A diferencia de los grids sin freno, limita cada cadena por porcentaje (10%) y por techo duro en dólares ($400). La peor cadena en 2 años fue de -$394,56.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* ASIAN PILAR 2: INFORME MT5 + COMPARATIVA 1A vs 2A + DESGLOSE MENSUAL */}
                    <div className="glass-card p-5 sm:p-7 border border-white/10 rounded-2xl mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/5">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-emerald-400">ASIAN · Pilar 02 · Certificación Estadística</span>
                                <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    Informe Estadístico MT5 & Comparativa 1 Año vs 2 Años
                                </h3>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-black uppercase tracking-wider shrink-0">
                                Profit Factor: 2.66 · 20/23 Meses Verdes
                            </div>
                        </div>

                        <div className="rounded-xl overflow-hidden border border-white/10 bg-black/80 p-2 shadow-xl mb-6">
                            <a href="/images/backtests/backtest_asian_2y_informe.png" target="_blank" rel="noopener noreferrer" title="Clic para ampliar en alta resolución" className="block cursor-zoom-in">
                                <img
                                    src="/images/backtests/backtest_asian_2y_informe.png"
                                    alt="Informe Estadístico MT5 MAIKO PRO ASIAN v1 2 Años"
                                    className="w-full h-auto rounded-lg object-contain hover:scale-[1.006] transition-transform duration-300"
                                />
                            </a>
                        </div>

                        {/* Comparativa 1 Año vs 2 Años */}
                        <div className="mb-7">
                            <h4 className="text-xs font-black text-cyan-400 uppercase tracking-wider mb-3">📊 Comparativa Directa: 1 Año (2026) vs 2 Años (2025–2026)</h4>
                            <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/40">
                                <table className="w-full text-left border-collapse text-xs">
                                    <thead>
                                        <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px] bg-white/[0.02]">
                                            <th className="py-2.5 px-4">Métrica Auditada (XAUUSD M1)</th>
                                            <th className="py-2.5 px-4 text-cyan-300">1 Año (2026 · Ene–Nov)</th>
                                            <th className="py-2.5 px-4 text-emerald-400">2 Años (2025–2026 Completo)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 font-mono text-[11px] sm:text-xs">
                                        <tr>
                                            <td className="py-2.5 px-4 text-slate-300 font-sans">Beneficio Neto (Lote 0.02)</td>
                                            <td className="py-2.5 px-4 text-cyan-300 font-bold">+$19.148,00</td>
                                            <td className="py-2.5 px-4 text-emerald-400 font-bold">+$25.485,32</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2.5 px-4 text-slate-300 font-sans">Operaciones Ejecutadas</td>
                                            <td className="py-2.5 px-4 text-slate-200">4.611 órdenes</td>
                                            <td className="py-2.5 px-4 text-slate-200">7.423 órdenes (5.781 cadenas)</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2.5 px-4 text-slate-300 font-sans">Profit Factor / Recovery Factor</td>
                                            <td className="py-2.5 px-4 text-slate-200">2.71 / 22.8x</td>
                                            <td className="py-2.5 px-4 text-emerald-400 font-bold">2.66 / 29.66x</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2.5 px-4 text-slate-300 font-sans">Drawdown Máximo de Equidad</td>
                                            <td className="py-2.5 px-4 text-slate-200">3.92%</td>
                                            <td className="py-2.5 px-4 text-emerald-400 font-bold">3.19% ($859,30)</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2.5 px-4 text-slate-300 font-sans">Meses en Positivo</td>
                                            <td className="py-2.5 px-4 text-cyan-300 font-bold">10 / 11 meses</td>
                                            <td className="py-2.5 px-4 text-emerald-400 font-bold">20 / 23 meses (87%)</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Desglose Mensual 2026 */}
                        <div>
                            <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider mb-3">📅 Desglose Mensual Auditado — Año 2026 (2025 cerró en +$6.337,32 con 10/12 meses en verde)</h4>
                            <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/30">
                                <table className="w-full text-left border-collapse text-xs">
                                    <thead>
                                        <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px]">
                                            <th className="py-2.5 px-3">Mes</th>
                                            <th className="py-2.5 px-3">Órdenes</th>
                                            <th className="py-2.5 px-3">Gan / Per</th>
                                            <th className="py-2.5 px-3">Acierto Cadenas</th>
                                            <th className="py-2.5 px-3">Beneficio Neto</th>
                                            <th className="py-2.5 px-3">Estado</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 font-mono text-[11px]">
                                        {ASIAN_MONTHLY_2026.map((row) => (
                                            <tr key={row.mes}>
                                                <td className="py-2 px-3 font-sans font-semibold text-white">{row.mes}</td>
                                                <td className="py-2 px-3 text-slate-300">{row.trades}</td>
                                                <td className="py-2 px-3 text-slate-400">{row.wl}</td>
                                                <td className="py-2 px-3 text-cyan-300 font-bold">{row.chains}</td>
                                                <td className={`py-2 px-3 font-bold ${row.pos ? "text-emerald-400" : "text-rose-400"}`}>{row.pnl}</td>
                                                <td className="py-2 px-3">
                                                    <span className={`px-2 py-0.5 rounded-full text-[9px] uppercase font-bold ${row.pos ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
                                                        {row.pos ? "POSITIVO" : "CONTROLADO"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* ASIAN PILAR 3: MONTE CARLO 2.000 SIMULACIONES */}
                    <div className="glass-card p-5 sm:p-7 border border-cyan-500/20 rounded-2xl mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/5">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-cyan-400">ASIAN · Pilar 03 · Ciencia Cuantitativa</span>
                                <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    Simulación Monte Carlo ASIAN v1 (2.000 Iteraciones)
                                </h3>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[11px] font-black uppercase tracking-wider shrink-0">
                                Riesgo de Ruina: 0.00%
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed max-w-4xl mb-5">
                            Reordenamiento aleatorio de las <strong className="text-white font-medium">5.781 cadenas completas</strong> de los últimos 2 años en 2.000 universos paralelos. El <strong className="text-cyan-300 font-medium">100% de las simulaciones (2.000 de 2.000)</strong> terminó en beneficio neto con un riesgo matemático de quiebra del <strong className="text-emerald-400 font-medium">0.00%</strong>.
                        </p>

                        <div className="rounded-xl overflow-hidden border border-cyan-500/30 bg-black/80 p-2 shadow-xl mb-5">
                            <a href="/images/backtests/backtest_asian_monte_carlo.png" target="_blank" rel="noopener noreferrer" title="Clic para ampliar en alta resolución" className="block cursor-zoom-in">
                                <img
                                    src="/images/backtests/backtest_asian_monte_carlo.png"
                                    alt="Simulación Monte Carlo 2.000 iteraciones MAIKO PRO ASIAN v1"
                                    className="w-full h-auto rounded-lg object-contain hover:scale-[1.006] transition-transform duration-300"
                                />
                            </a>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-white/5">
                            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                                <h4 className="text-[11px] font-black text-cyan-400 uppercase tracking-wider mb-1.5">Drawdown Mediano P50: 11.72% ($435)</h4>
                                <p className="text-xs text-text-muted font-light leading-relaxed">
                                    Incluso alterando el orden de todas las rachas históricas, el 50% de las simulaciones mantiene un drawdown relativo inferior al 11.72%, y el percentil extremo P95 queda acotado en 25.92% ($626).
                                </p>
                            </div>
                            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                                <h4 className="text-[11px] font-black text-cyan-400 uppercase tracking-wider mb-1.5">Confianza Estadística Z-Score: 99.74%</h4>
                                <p className="text-xs text-text-muted font-light leading-relaxed">
                                    Con 7.423 operaciones auditadas y una correlación lineal de 0.984, la probabilidad de que este rendimiento sea producto del azar queda matemáticamente descartada.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* ASIAN PILAR 4: PRUEBAS DE ESTRÉS */}
                    <div className="glass-card p-5 sm:p-7 border border-purple-500/20 rounded-2xl mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/5">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-purple-400">ASIAN · Pilar 04 · Resistencia a Condiciones Hostiles</span>
                                <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    Pruebas de Estrés Institucional — Spread, Slippage y Fallos
                                </h3>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[11px] font-black uppercase tracking-wider shrink-0">
                                Rentable hasta +5.0 Pips Extra
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed max-w-4xl mb-5">
                            Penalización artificial sobre las 7.423 operaciones añadiendo sobrecostes de spread/slippage (+1.5, +3.0 y +5.0 pips extra por orden) y un escenario de estrés extremo con 10% de cadenas ganadoras anuladas. Incluso en el peor escenario hostil, el algoritmo conserva <strong className="text-emerald-400 font-medium">+$14.277</strong> de beneficio neto.
                        </p>

                        <div className="rounded-xl overflow-hidden border border-purple-500/30 bg-black/80 p-2 shadow-xl">
                            <a href="/images/backtests/backtest_asian_stress_testing.png" target="_blank" rel="noopener noreferrer" title="Clic para ampliar en alta resolución" className="block cursor-zoom-in">
                                <img
                                    src="/images/backtests/backtest_asian_stress_testing.png"
                                    alt="Stress Testing MAIKO PRO ASIAN v1"
                                    className="w-full h-auto rounded-lg object-contain hover:scale-[1.006] transition-transform duration-300"
                                />
                            </a>
                        </div>
                    </div>

                    {/* ASIAN PILAR 5: COMPARATIVA MODO DÍA ON (2-21h · PAUSA 5 MIN) */}
                    <div className="glass-card p-5 sm:p-7 border border-emerald-500/30 bg-gradient-to-br from-emerald-500/[0.06] via-black/40 to-transparent rounded-2xl mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/5">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-emerald-400">ASIAN · MODO DÍA ON (02:00–21:00) · PAUSA 5 MIN TRAS SL</span>
                                <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    Auditoría 2 Años con Modo Día Activado: +$70.374,03
                                </h3>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] font-black uppercase tracking-wider shrink-0">
                                22/23 Meses Verdes · Ruina 0.00%
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed max-w-4xl mb-5">
                            Activando el botón <strong className="text-cyan-300 font-medium">MODO DÍA: ON</strong> desde el HUD (con pausa inteligente de <strong className="text-white font-medium">5 minutos tras Stop Loss</strong> y meta diaria editable de <strong className="text-amber-300 font-medium">$50/día</strong>), el motor ejecutó <strong className="text-white font-medium">19.081 operaciones (14.955 cadenas, 89.80% positivas)</strong> en 2 años con <strong className="text-emerald-400 font-medium">Profit Factor 2.70</strong>, <strong className="text-emerald-400 font-medium">Recovery Factor 50.32x</strong>, <strong className="text-white font-medium">LR Correlation 0.99</strong> y <strong className="text-cyan-300 font-medium">0.00% riesgo de ruina</strong> en 2.000 simulaciones Monte Carlo.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="rounded-xl overflow-hidden border border-emerald-500/30 bg-black/80 p-2">
                                <a href="/images/backtests/backtest_asian_2y_dia_curva.png" target="_blank" rel="noopener noreferrer" title="Ampliar curva 2 años Modo Día ON" className="block cursor-zoom-in">
                                    <img
                                        src="/images/backtests/backtest_asian_2y_dia_curva.png"
                                        alt="Curva 2 Años MAIKO PRO ASIAN v1 Modo Día ON (+$70.374)"
                                        className="w-full h-auto rounded-lg object-contain hover:scale-[1.008] transition-transform duration-300"
                                    />
                                </a>
                            </div>
                            <div className="rounded-xl overflow-hidden border border-white/10 bg-black/80 p-2">
                                <a href="/images/backtests/backtest_asian_2y_dia_informe.png" target="_blank" rel="noopener noreferrer" title="Ampliar informe MT5 2 años Modo Día ON" className="block cursor-zoom-in">
                                    <img
                                        src="/images/backtests/backtest_asian_2y_dia_informe.png"
                                        alt="Informe MT5 2 Años MAIKO PRO ASIAN v1 Modo Día ON"
                                        className="w-full h-auto rounded-lg object-contain hover:scale-[1.008] transition-transform duration-300"
                                    />
                                </a>
                            </div>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/40">
                            <table className="w-full text-left border-collapse text-xs">
                                <thead>
                                    <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px] bg-white/[0.02]">
                                        <th className="py-2.5 px-4">Métrica 2 Años (2025–2026)</th>
                                        <th className="py-2.5 px-4 text-cyan-300">Solo Asia (02:00–10:00)</th>
                                        <th className="py-2.5 px-4 text-emerald-400">Modo Día ON (02:00–21:00 · 5m SL)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 font-mono text-[11px] sm:text-xs">
                                    <tr>
                                        <td className="py-2 px-4 text-slate-300 font-sans">Beneficio Neto (Lote 0.02)</td>
                                        <td className="py-2 px-4 text-cyan-300 font-bold">+$25.485,32</td>
                                        <td className="py-2 px-4 text-emerald-400 font-bold">+$70.374,03</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 px-4 text-slate-300 font-sans">Profit Factor / Recovery Factor</td>
                                        <td className="py-2 px-4 text-slate-200">2.66 / 29.66x</td>
                                        <td className="py-2 px-4 text-emerald-400 font-bold">2.70 / 50.32x</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 px-4 text-slate-300 font-sans">Cadenas Positivas / Meses Verdes</td>
                                        <td className="py-2 px-4 text-slate-200">89.08% · 20/23 meses</td>
                                        <td className="py-2 px-4 text-emerald-400 font-bold">89.80% · 22/23 meses</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 px-4 text-slate-300 font-sans">DD Máx Equidad / Monte Carlo Ruina</td>
                                        <td className="py-2 px-4 text-slate-200">3.19% · 0.00% ruina</td>
                                        <td className="py-2 px-4 text-emerald-400 font-bold">1.97% · 0.00% ruina</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* CTA ASIAN */}
                    <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-[#081018] to-blue-500/10 border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-5">
                        <div>
                            <div className="text-[10px] font-black text-cyan-400 uppercase tracking-widest mb-1">LISTO PARA TU METATRADER 5</div>
                            <h4 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight">Prueba MAIKO PRO ASIAN v1 en Cuenta Demo</h4>
                            <p className="text-xs text-slate-300 font-light mt-1">Configuración blindada de serie (02:00–10:00, SL 10% + $400) lista para instalar en 2 minutos.</p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <a
                                href="/uploads/bots/06_MAIKO_PRO_ASIAN_DEMO_v1.ex5"
                                download
                                className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 transition-all"
                            >
                                ⬇️ Descargar ASIAN Demo (.EX5)
                            </a>
                            <Link
                                href="/bots/cmx7mhb6f0001vhx4dyhx8e4a"
                                className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-cyan-500/40 text-cyan-300 font-black text-xs uppercase tracking-wider transition-all"
                            >
                                🚀 Licencia ASIAN Real
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ===================================================================== */}
                {/* BLOQUE 2: AUDITORÍA MAIKO PRO GOLD YANE v11.35                         */}
                {/* ===================================================================== */}
                <section id="auditoria-yane" className="scroll-mt-24 pt-12 border-t border-white/10 mb-20">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-amber-500/20">
                        <div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-400">AUDITORÍA 02 · SCALPING INSTITUCIONAL XAUUSD · M5</span>
                            <h2 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                MAIKO PRO GOLD YANE v11.35 — Auditoría Cuantitativa
                            </h2>
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-black uppercase tracking-wider shrink-0">
                            ✓ Backtest Oficial M5 · 100% Ticks Reales
                        </div>
                    </div>

                    {/* 4 KPI Top Cards — YANE */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
                        <div className="glass-card p-4 sm:p-5 border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-black/40 to-transparent rounded-2xl">
                            <div className="text-[10px] text-amber-400 font-black uppercase tracking-wider mb-1">Beneficio Neto Auditado</div>
                            <div className="text-xl sm:text-2xl font-black text-white italic tracking-tight mb-0.5">+$7.764,72</div>
                            <div className="text-[11px] text-emerald-400 font-bold">+802.06% ROI (Depósito: $1.000)</div>
                        </div>

                        <div className="glass-card p-4 sm:p-5 border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-black/40 to-transparent rounded-2xl">
                            <div className="text-[10px] text-emerald-400 font-black uppercase tracking-wider mb-1">Tasa de Acierto (Win Rate)</div>
                            <div className="text-xl sm:text-2xl font-black text-white italic tracking-tight mb-0.5">89.83%</div>
                            <div className="text-[11px] text-slate-300 font-light">6.330 ganadas / 7.047 órdenes</div>
                        </div>

                        <div className="glass-card p-4 sm:p-5 border border-blue-500/30 bg-gradient-to-br from-blue-500/10 via-black/40 to-transparent rounded-2xl">
                            <div className="text-[10px] text-blue-400 font-black uppercase tracking-wider mb-1">Drawdown Máx Equidad</div>
                            <div className="text-xl sm:text-2xl font-black text-white italic tracking-tight mb-0.5">9.45%</div>
                            <div className="text-[11px] text-slate-300 font-light">SL 15% de protección de serie</div>
                        </div>

                        <div className="glass-card p-4 sm:p-5 border border-purple-500/30 bg-gradient-to-br from-purple-500/10 via-black/40 to-transparent rounded-2xl">
                            <div className="text-[10px] text-purple-400 font-black uppercase tracking-wider mb-1">Riesgo Ruina (Monte Carlo)</div>
                            <div className="text-xl sm:text-2xl font-black text-white italic tracking-tight mb-0.5">0.00%</div>
                            <div className="text-[11px] text-purple-300 font-bold">2.000 simulaciones aleatorias</div>
                        </div>
                    </div>

                    {/* YANE PILAR 1: CURVA */}
                    <div className="glass-card p-5 sm:p-7 border border-white/10 rounded-2xl mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/5">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-amber-400">YANE · Pilar 01 · Comportamiento de Capital</span>
                                <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    Curva de Crecimiento Oficial — MAIKO PRO GOLD YANE v11.35
                                </h3>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-black uppercase tracking-wider shrink-0">
                                ✓ Calidad Historial: 100% Real Ticks
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed max-w-4xl mb-5">
                            Curva de equidad oficial de la arquitectura <strong className="text-amber-300 font-medium">MAIKO PRO GOLD YANE v11.35</strong> en <strong className="text-white font-medium">XAUUSD (Oro)</strong>. Se aprecia un avance ascendente continuo sin caídas parabólicas gracias a sus filtros propietarios de estructura, gestión dinámica de exposición y protección automática frente a eventos de alta volatilidad.
                        </p>

                        <div className="rounded-xl overflow-hidden border border-amber-500/30 bg-black/80 p-2 shadow-xl mb-6">
                            <a href="/images/backtests/backtest_2026_curva.png" target="_blank" rel="noopener noreferrer" title="Clic para ampliar en alta resolución" className="block cursor-zoom-in">
                                <img
                                    src="/images/backtests/backtest_2026_curva.png"
                                    alt="Curva de Balance y Patrimonio MAIKO PRO GOLD YANE v11.35"
                                    className="w-full h-auto rounded-lg object-contain hover:scale-[1.006] transition-transform duration-300"
                                />
                            </a>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-white/5">
                            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                                <h4 className="text-[11px] font-black text-amber-400 uppercase tracking-wider mb-1.5">1. Salida SOS Dinámica</h4>
                                <p className="text-xs text-text-muted font-light leading-relaxed">
                                    Si el mercado inicia una extensión contra la primera orden, dispara un refuerzo calibrado y busca salida limpia en BreakEven (+$0.50), protegiendo el margen.
                                </p>
                            </div>
                            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                                <h4 className="text-[11px] font-black text-amber-400 uppercase tracking-wider mb-1.5">2. Filtro Dinámico de Zonas Institucionales</h4>
                                <p className="text-xs text-text-muted font-light leading-relaxed">
                                    Bloquea compras en techos estructurales y ventas en suelos mayores para evitar quedar atrapado en extremos del rango diario.
                                </p>
                            </div>
                            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                                <h4 className="text-[11px] font-black text-amber-400 uppercase tracking-wider mb-1.5">3. Bloqueo Quirúrgico de Noticias</h4>
                                <p className="text-xs text-text-muted font-light leading-relaxed">
                                    Pausas automáticas en ventanas macro EE.UU. y cierre forzoso los viernes para no arrastrar posiciones abiertas durante el fin de semana.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* YANE PILAR 2: INFORME MT5 + TABLA MENSUAL */}
                    <div className="glass-card p-5 sm:p-7 border border-white/10 rounded-2xl mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/5">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-emerald-400">YANE · Pilar 02 · Certificación Estadística</span>
                                <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    Informe Estadístico Completo MT5 — YANE v11.35
                                </h3>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-black uppercase tracking-wider shrink-0">
                                Profit Factor: 3.12 · Sharpe: 15.96
                            </div>
                        </div>

                        <div className="rounded-xl overflow-hidden border border-white/10 bg-black/80 p-2 shadow-xl mb-6">
                            <a href="/images/backtests/backtest_2026_informe.png" target="_blank" rel="noopener noreferrer" title="Clic para ampliar en alta resolución" className="block cursor-zoom-in">
                                <img
                                    src="/images/backtests/backtest_2026_informe.png"
                                    alt="Informe Estadístico MT5 MAIKO PRO GOLD YANE v11.35"
                                    className="w-full h-auto rounded-lg object-contain hover:scale-[1.006] transition-transform duration-300"
                                />
                            </a>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/30">
                            <table className="w-full text-left border-collapse text-xs">
                                <thead>
                                    <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px]">
                                        <th className="py-2.5 px-3">Mes Auditado</th>
                                        <th className="py-2.5 px-3">Trades</th>
                                        <th className="py-2.5 px-3">Gan / Per</th>
                                        <th className="py-2.5 px-3">Acierto</th>
                                        <th className="py-2.5 px-3">Beneficio Neto</th>
                                        <th className="py-2.5 px-3">Estado</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 font-mono text-[11px]">
                                    {[
                                        ["Enero 2026", "447", "417 / 30", "93.29%", "+$599,36"],
                                        ["Febrero 2026", "306", "282 / 24", "92.16%", "+$366,34"],
                                        ["Marzo 2026", "315", "294 / 21", "93.33%", "+$622,44"],
                                        ["Abril 2026", "477", "445 / 32", "93.29%", "+$788,06"],
                                        ["Mayo 2026", "480", "443 / 36", "92.29%", "+$669,78"],
                                        ["Junio 2026", "526", "482 / 43", "91.63%", "+$1.146,64"],
                                        ["Julio 2026", "535", "496 / 39", "92.71%", "+$953,50"],
                                        ["Agosto 2026", "496", "462 / 34", "93.15%", "+$475,78"],
                                        ["Septiembre 2026", "581", "539 / 42", "92.77%", "+$1.239,64"],
                                        ["Octubre 2026", "509", "480 / 29", "94.30%", "+$1.006,88"],
                                    ].map(([mes, trades, wl, wr, pnl]) => (
                                        <tr key={mes}>
                                            <td className="py-2 px-3 font-sans font-semibold text-white">{mes}</td>
                                            <td className="py-2 px-3 text-slate-300">{trades}</td>
                                            <td className="py-2 px-3 text-slate-400">{wl}</td>
                                            <td className="py-2 px-3 text-emerald-400 font-bold">{wr}</td>
                                            <td className="py-2 px-3 text-emerald-400 font-bold">{pnl}</td>
                                            <td className="py-2 px-3"><span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[9px] uppercase font-bold">POSITIVO</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* YANE PILAR 3: MONTE CARLO */}
                    <div className="glass-card p-5 sm:p-7 border border-white/10 rounded-2xl mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/5">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-amber-400">YANE · Pilar 03 · Ciencia Cuantitativa</span>
                                <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    Simulación Monte Carlo YANE v11.35 (2.000 Iteraciones)
                                </h3>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-black uppercase tracking-wider shrink-0">
                                Riesgo de Ruina: 0.00%
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed max-w-4xl mb-5">
                            El remuestreo de <strong className="text-white font-medium">Monte Carlo</strong> baraja aleatoriamente el orden de las operaciones en 2.000 escenarios alternativos. El 100% de las curvas arrojó balance final en beneficios, descartando la aleatoriedad con un <strong className="text-amber-300 font-medium">Z-Score de +2.13</strong>.
                        </p>

                        <div className="rounded-xl overflow-hidden border border-amber-500/30 bg-black/80 p-2 shadow-xl mb-5">
                            <a href="/images/backtests/backtest_monte_carlo.png" target="_blank" rel="noopener noreferrer" title="Clic para ampliar en alta resolución" className="block cursor-zoom-in">
                                <img
                                    src="/images/backtests/backtest_monte_carlo.png"
                                    alt="Simulación Monte Carlo MAIKO PRO GOLD YANE v11.35"
                                    className="w-full h-auto rounded-lg object-contain hover:scale-[1.006] transition-transform duration-300"
                                />
                            </a>
                        </div>

                        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
                            <span className="text-lg shrink-0">💡</span>
                            <div className="text-xs text-slate-300 font-light leading-relaxed">
                                <strong className="text-amber-400 font-semibold block mb-0.5">Nota Metodológica sobre la Meta Diaria:</strong>
                                Este backtest se ejecutó con una meta diaria exigente de <strong className="text-white">$60/día</strong> para someter el motor al máximo estrés. En la versión entregada a clientes fijamos de serie <strong className="text-emerald-400">$20/día</strong> (<code className="text-amber-300 bg-black/40 px-1.5 py-0.5 rounded text-[11px]">TargetDiario = 20.0</code>), editable en cualquier momento desde los ajustes del robot.
                            </div>
                        </div>
                    </div>

                    {/* YANE PILAR 4: STRESS TESTING */}
                    <div className="glass-card p-5 sm:p-7 border border-white/10 rounded-2xl mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/5">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-purple-400">YANE · Pilar 04 · Resistencia a Cisnes Negros</span>
                                <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    Pruebas de Estrés Institucional — YANE v11.35
                                </h3>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[11px] font-black uppercase tracking-wider shrink-0">
                                Calmar Ratio: 45.27
                            </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed max-w-4xl mb-5">
                            Simulación de condiciones hostiles: ensanchamiento drástico de spreads, latencia inducida y deslizamiento (slippage) frente a crisis de liquidez en brokers ECN/RAW.
                        </p>

                        <div className="rounded-xl overflow-hidden border border-purple-500/30 bg-black/80 p-2 shadow-xl">
                            <a href="/images/backtests/backtest_stress_testing.png" target="_blank" rel="noopener noreferrer" title="Clic para ampliar en alta resolución" className="block cursor-zoom-in">
                                <img
                                    src="/images/backtests/backtest_stress_testing.png"
                                    alt="Stress Testing MAIKO PRO GOLD YANE v11.35"
                                    className="w-full h-auto rounded-lg object-contain hover:scale-[1.006] transition-transform duration-300"
                                />
                            </a>
                        </div>
                    </div>

                    {/* CTA DUAL YANE + ASIAN */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-700"></div>
                        <div className="relative bg-[#0c0904]/95 border border-amber-500/40 rounded-2xl p-6 sm:p-9 text-center overflow-hidden">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[10px] font-black uppercase tracking-widest mb-3">
                                <span>PRESETS GANADORES CONFIGURADOS DE SERIE</span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-tight mb-2">
                                Prueba Ambas Estrategias en Tu MetaTrader 5
                            </h3>
                            <p className="text-slate-300 text-xs sm:text-sm font-light max-w-xl mx-auto mb-6 leading-relaxed">
                                Descarga gratis las versiones Demo de <strong className="text-amber-300">YANE v11.35</strong> y <strong className="text-cyan-300">ASIAN v1</strong> con el manual oficial en PDF. Listos para probar 7 días en cuenta Demo.
                            </p>
                            <div className="flex flex-wrap gap-3 justify-center items-center">
                                <a
                                    href="/uploads/bots/07_MAIKO_PRO_GOLD_YANE_DEMO_v11.35.ex5"
                                    download
                                    className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 transition-all"
                                >
                                    ⬇️ Descargar YANE Demo (.EX5)
                                </a>
                                <a
                                    href="/uploads/bots/06_MAIKO_PRO_ASIAN_DEMO_v1.ex5"
                                    download
                                    className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 transition-all"
                                >
                                    ⬇️ Descargar ASIAN Demo (.EX5)
                                </a>
                                <a
                                    href="/uploads/Manual_Maiko_Pro_Gold.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download
                                    className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white/80 hover:text-white font-black text-xs uppercase tracking-wider transition-all"
                                >
                                    📖 Manual (.PDF)
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ===================================================================== */}
                {/* SECCIÓN 3: MURO DE BENEFICIOS Y COMUNIDAD                              */}
                {/* ===================================================================== */}
                <section id="comunidad" className="scroll-mt-24 pt-10 border-t border-white/5">
                    <div className="text-center max-w-2xl mx-auto mb-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-success/30 bg-success/10 text-success text-[10px] font-black uppercase tracking-widest mb-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></span>
                            <span>COMUNIDAD OFICIAL</span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-tight mb-2">
                            Muro de Resultados de la Comunidad
                        </h2>
                        <p className="text-xs sm:text-sm text-text-muted font-light">
                            Capturas compartidas por usuarios y alumnos operando en cuentas de demostración y cuentas reales.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-12">
                        {[
                            { id: 1, src: "/images/testimonials/resultado_1.jpg", label: "MAIKO Operativo", type: "Demo", name: "David G." },
                            { id: 2, src: "/images/testimonials/resultado_2.jpg", label: "MAIKO PRO GOLD YANE HUD", type: "Demo", name: "Javier R." },
                            { id: 3, src: "/images/testimonials/resultado_3.mp4", label: "Historial Auditado", type: "Demo", name: "Laura M." },
                            { id: 4, src: "/images/testimonials/resultado_4.mp4", label: "Ejecución en Directo", type: "Demo", name: "Carlos T." }
                        ].map((item) => (
                            <div key={item.id} className="glass-card p-3.5 border border-white/10 relative overflow-hidden group hover:border-success/30 transition-all rounded-2xl">
                                <div className="absolute top-0 right-0 p-3.5 z-20 pointer-events-none">
                                    <span className="bg-success text-black text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest shadow-lg shadow-success/20">
                                        Verificado
                                    </span>
                                </div>

                                <a
                                    href={item.src}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="Ver recurso completo"
                                    className="aspect-[4/3] bg-black/50 rounded-xl mb-3 relative overflow-hidden border border-white/5 flex items-center justify-center block cursor-zoom-in hover:border-success/50 transition-colors"
                                >
                                    {item.src.endsWith('.mp4') || item.src.endsWith('.webm') ? (
                                        <video
                                            src={item.src}
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <Image
                                            src={item.src}
                                            alt="Resultado"
                                            fill
                                            className="object-contain group-hover:scale-105 transition-transform duration-500"
                                        />
                                    )}
                                </a>

                                <div className="flex items-center justify-between px-1">
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-text-muted font-bold uppercase">
                                            {item.name.charAt(0)}
                                        </div>
                                        <span className="text-xs text-text-muted font-medium">{item.name}</span>
                                    </div>
                                    <span className="text-[10px] text-text-muted/60 uppercase tracking-widest">{item.label} ({item.type})</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-6 sm:p-8 glass-card border border-brand/20 bg-brand/5 max-w-2xl mx-auto rounded-2xl text-center">
                        <h3 className="text-lg sm:text-xl font-black text-white uppercase italic tracking-tight mb-2">¿Operas con MAIKO PRO?</h3>
                        <p className="text-xs text-text-muted font-light mb-5 max-w-md mx-auto">
                            Envíanos tus resultados y capturas de MetaTrader 5 a nuestro canal de soporte para ser verificado en nuestro muro institucional.
                        </p>
                        <a href="https://t.me/Kopytrading" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#24A1DE] hover:bg-[#1a85b9] text-white font-bold py-3 px-6 rounded-full uppercase tracking-widest text-xs transition-colors shadow-lg shadow-[#24A1DE]/20">
                            Enviar Captura por Telegram →
                        </a>
                    </div>
                </section>

            </div>
        </div>
    );
}
