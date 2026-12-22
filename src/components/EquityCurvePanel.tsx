"use client";

import { useMemo, useState } from "react";
import { Card } from "./ui/Card";
import { TrendingUp, TrendingDown, Activity, Award, ShieldAlert, BarChart2 } from "lucide-react";

interface TradeItem {
    id: string;
    profit: number;
    closedAt: string;
    botName?: string;
}

interface DaySummary {
    date: string; // YYYY-MM-DD
    profit: number;
    count: number;
    wins: number;
    losses: number;
    breakeven: number;
    trades: TradeItem[];
}

interface EquityCurvePanelProps {
    data: DaySummary[];
    currencySymbol?: string;
    selectedLabel?: string;
}

const MONTH_SHORT_ES = [
    "Ene", "Feb", "Mar", "Abr", "May", "Jun",
    "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
];

function fmtShortDate(dateKey: string): string {
    const parts = dateKey.split("-").map(Number);
    if (parts.length !== 3) return dateKey;
    const [, m, d] = parts;
    return `${d} ${MONTH_SHORT_ES[(m || 1) - 1] || ""}`;
}

function fmtMoney(val: number, sym: string): string {
    const sign = val > 0 ? "+" : val < 0 ? "-" : "";
    return `${sign}${Math.abs(val).toFixed(2)}${sym}`;
}

export function EquityCurvePanel({
    data,
    currencySymbol = "$",
    selectedLabel = "Todos los bots operativos",
}: EquityCurvePanelProps) {
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

    const stats = useMemo(() => {
        const sorted = [...data].sort((a, b) => a.date.localeCompare(b.date));

        let cumulative = 0;
        let peak = 0;
        let maxDrawdown = 0;
        let grossProfit = 0;
        let grossLoss = 0;
        let totalTrades = 0;
        let totalWins = 0;
        let totalLosses = 0;
        let bestDay: DaySummary | null = null;
        let worstDay: DaySummary | null = null;

        const points: Array<{
            date: string;
            dailyProfit: number;
            cumulative: number;
            count: number;
            wins: number;
            losses: number;
        }> = [];

        const monthlyMap: Record<
            string,
            { key: string; label: string; profit: number; count: number; wins: number; losses: number }
        > = {};

        for (const day of sorted) {
            cumulative = Number((cumulative + day.profit).toFixed(2));
            if (cumulative > peak) peak = cumulative;
            const dd = cumulative - peak;
            if (dd < maxDrawdown) maxDrawdown = dd;

            totalTrades += day.count;
            totalWins += day.wins;
            totalLosses += day.losses;

            for (const t of day.trades || []) {
                const tp = Number(t.profit) || 0;
                if (tp > 0) grossProfit += tp;
                else if (tp < 0) grossLoss += Math.abs(tp);
            }
            if ((!day.trades || day.trades.length === 0) && day.profit !== 0) {
                if (day.profit > 0) grossProfit += day.profit;
                else grossLoss += Math.abs(day.profit);
            }

            if (!bestDay || day.profit > bestDay.profit) bestDay = day;
            if (!worstDay || day.profit < worstDay.profit) worstDay = day;

            points.push({
                date: day.date,
                dailyProfit: day.profit,
                cumulative,
                count: day.count,
                wins: day.wins,
                losses: day.losses,
            });

            const ym = day.date.slice(0, 7); // YYYY-MM
            const [yStr, mStr] = ym.split("-");
            const mIdx = Math.max(0, Math.min(11, Number(mStr) - 1));
            if (!monthlyMap[ym]) {
                monthlyMap[ym] = {
                    key: ym,
                    label: `${MONTH_SHORT_ES[mIdx]} ${yStr}`,
                    profit: 0,
                    count: 0,
                    wins: 0,
                    losses: 0,
                };
            }
            monthlyMap[ym].profit = Number((monthlyMap[ym].profit + day.profit).toFixed(2));
            monthlyMap[ym].count += day.count;
            monthlyMap[ym].wins += day.wins;
            monthlyMap[ym].losses += day.losses;
        }

        const winRate = totalTrades > 0 ? (totalWins / totalTrades) * 100 : 0;
        const profitFactor =
            grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? 99.99 : 0;
        const avgPerTrade = totalTrades > 0 ? cumulative / totalTrades : 0;

        const months = Object.values(monthlyMap).sort((a, b) => a.key.localeCompare(b.key));
        const maxAbsMonth = months.reduce((acc, m) => Math.max(acc, Math.abs(m.profit)), 1);

        return {
            points,
            months,
            maxAbsMonth,
            netProfit: cumulative,
            maxDrawdown: Number(maxDrawdown.toFixed(2)),
            grossProfit: Number(grossProfit.toFixed(2)),
            grossLoss: Number(grossLoss.toFixed(2)),
            profitFactor,
            winRate,
            totalTrades,
            totalWins,
            totalLosses,
            avgPerTrade,
            bestDay,
            worstDay,
            daysOperated: sorted.length,
        };
    }, [data]);

    if (stats.points.length === 0) {
        return (
            <Card className="p-6 bg-black/40 border border-white/10 text-center space-y-2">
                <Activity className="w-8 h-8 text-white/25 mx-auto" />
                <p className="text-sm font-black uppercase tracking-wider text-white/70">
                    Sin trayectoria registrada todavía
                </p>
                <p className="text-xs text-white/40 max-w-md mx-auto">
                    En cuanto {selectedLabel} cierre operaciones sincronizadas, aquí aparecerá su curva de trayectoria estilo Myfxbook y su resumen mensual.
                </p>
            </Card>
        );
    }

    // Construir serie SVG con punto inicial 0.00 para ver arranque real
    const chartSeries = [
        {
            date: "Inicio",
            dailyProfit: 0,
            cumulative: 0,
            count: 0,
            wins: 0,
            losses: 0,
        },
        ...stats.points,
    ];

    const W = 820;
    const H = 260;
    const padL = 62;
    const padR = 20;
    const padT = 22;
    const padB = 34;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;

    const vals = chartSeries.map((p) => p.cumulative);
    let minV = Math.min(0, ...vals);
    let maxV = Math.max(0, ...vals);
    if (minV === maxV) {
        minV -= 10;
        maxV += 10;
    } else {
        const margin = (maxV - minV) * 0.12;
        minV -= margin;
        maxV += margin;
    }

    const toX = (i: number) =>
        padL + (chartSeries.length > 1 ? (i / (chartSeries.length - 1)) * innerW : innerW / 2);
    const toY = (v: number) => padT + ((maxV - v) / (maxV - minV)) * innerH;

    const lineCoords = chartSeries.map((p, i) => `${toX(i).toFixed(1)},${toY(p.cumulative).toFixed(1)}`);
    const polylineStr = lineCoords.join(" ");
    const zeroY = toY(0);
    const areaPath =
        `M ${toX(0).toFixed(1)},${zeroY.toFixed(1)} ` +
        chartSeries.map((p, i) => `L ${toX(i).toFixed(1)},${toY(p.cumulative).toFixed(1)}`).join(" ") +
        ` L ${toX(chartSeries.length - 1).toFixed(1)},${zeroY.toFixed(1)} Z`;

    const isPositive = stats.netProfit >= 0;
    const strokeColor = isPositive ? "#22d38a" : "#f45266";
    const gradId = isPositive ? "eqGradPos" : "eqGradNeg";

    // 4 niveles en eje Y
    const yTicks = [0, 1, 2, 3].map((k) => minV + ((maxV - minV) * k) / 3);

    // 4 etiquetas en eje X
    const xTickIndices = Array.from(
        new Set([
            1,
            Math.max(1, Math.floor(chartSeries.length * 0.35)),
            Math.max(1, Math.floor(chartSeries.length * 0.7)),
            chartSeries.length - 1,
        ])
    ).filter((idx) => idx < chartSeries.length);

    const activePoint =
        hoveredIdx !== null && chartSeries[hoveredIdx]
            ? chartSeries[hoveredIdx]
            : chartSeries[chartSeries.length - 1];

    return (
        <Card className="p-4 sm:p-5 bg-gradient-to-b from-[#121622] to-[#0b0e16] border border-white/10 space-y-5 overflow-hidden">
            {/* CABECERA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black uppercase tracking-wider text-white">
                            <BarChart2 className="w-4 h-4 text-amber-400" />
                            Trayectoria y Curva de Crecimiento
                        </span>
                        <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                isPositive
                                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
                                    : "bg-red-500/15 text-red-300 border-red-500/40"
                            }`}
                        >
                            {isPositive ? (
                                <TrendingUp className="w-3 h-3" />
                            ) : (
                                <TrendingDown className="w-3 h-3" />
                            )}
                            {isPositive ? "ASCENDENTE" : "DESCENDENTE"} · {fmtMoney(stats.netProfit, currencySymbol)}
                        </span>
                    </div>
                    <p className="text-[11px] text-white/50 mt-1">
                        {selectedLabel} · {fmtShortDate(stats.points[0].date)} →{" "}
                        {fmtShortDate(stats.points[stats.points.length - 1].date)} ({stats.daysOperated}{" "}
                        {stats.daysOperated === 1 ? "día operado" : "días operados"})
                    </p>
                </div>

                {/* Punto interactivo actual / hover */}
                <div className="bg-black/45 border border-white/10 rounded-xl px-3 py-2 text-right shrink-0">
                    <p className="text-[9px] font-black uppercase tracking-widest text-white/40">
                        {activePoint.date === "Inicio"
                            ? "ARRANQUE"
                            : `ACUMULADO AL ${fmtShortDate(activePoint.date).toUpperCase()}`}
                    </p>
                    <div className="flex items-baseline justify-end gap-2 mt-0.5">
                        <span
                            className={`text-base sm:text-lg font-black font-mono ${
                                activePoint.cumulative >= 0 ? "text-emerald-400" : "text-red-400"
                            }`}
                        >
                            {fmtMoney(activePoint.cumulative, currencySymbol)}
                        </span>
                        {activePoint.date !== "Inicio" && (
                            <span
                                className={`text-[10px] font-mono font-bold ${
                                    activePoint.dailyProfit >= 0 ? "text-emerald-300/80" : "text-red-300/80"
                                }`}
                            >
                                (día: {fmtMoney(activePoint.dailyProfit, currencySymbol)} · {activePoint.count} ops)
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* RESUMEN TIPO BACKTEST / MYFXBOOK (6 MÉTRICAS CLAVE) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                <div className="bg-black/35 border border-white/10 rounded-xl p-2.5">
                    <p className="text-[9px] font-black uppercase tracking-wider text-white/40">Beneficio Neto</p>
                    <p
                        className={`text-sm sm:text-base font-black font-mono mt-1 ${
                            isPositive ? "text-emerald-400" : "text-red-400"
                        }`}
                    >
                        {fmtMoney(stats.netProfit, currencySymbol)}
                    </p>
                </div>

                <div className="bg-black/35 border border-white/10 rounded-xl p-2.5">
                    <p className="text-[9px] font-black uppercase tracking-wider text-white/40">Factor Beneficio</p>
                    <p className="text-sm sm:text-base font-black font-mono text-amber-300 mt-1">
                        {stats.profitFactor >= 99 ? "∞" : stats.profitFactor.toFixed(2)}
                    </p>
                </div>

                <div className="bg-black/35 border border-white/10 rounded-xl p-2.5">
                    <p className="text-[9px] font-black uppercase tracking-wider text-white/40">% Acierto</p>
                    <p className="text-sm sm:text-base font-black font-mono text-white mt-1">
                        {stats.winRate.toFixed(1)}%
                        <span className="text-[9px] text-white/40 ml-1">
                            ({stats.totalWins}W/{stats.totalLosses}L)
                        </span>
                    </p>
                </div>

                <div className="bg-black/35 border border-white/10 rounded-xl p-2.5">
                    <p className="text-[9px] font-black uppercase tracking-wider text-white/40 flex items-center gap-1">
                        <ShieldAlert className="w-3 h-3 text-amber-400/70" /> Drawdown Máx.
                    </p>
                    <p className="text-sm sm:text-base font-black font-mono text-red-400 mt-1">
                        {stats.maxDrawdown === 0 ? `0.00${currencySymbol}` : fmtMoney(stats.maxDrawdown, currencySymbol)}
                    </p>
                </div>

                <div className="bg-black/35 border border-white/10 rounded-xl p-2.5">
                    <p className="text-[9px] font-black uppercase tracking-wider text-white/40 flex items-center gap-1">
                        <Award className="w-3 h-3 text-emerald-400/80" /> Mejor Día
                    </p>
                    <p className="text-sm sm:text-base font-black font-mono text-emerald-400 mt-1">
                        {stats.bestDay ? fmtMoney(stats.bestDay.profit, currencySymbol) : `0.00${currencySymbol}`}
                    </p>
                </div>

                <div className="bg-black/35 border border-white/10 rounded-xl p-2.5">
                    <p className="text-[9px] font-black uppercase tracking-wider text-white/40">Total Ops / Media</p>
                    <p className="text-sm sm:text-base font-black font-mono text-cyan-300 mt-1">
                        {stats.totalTrades}
                        <span className="text-[9px] text-white/50 ml-1">
                            ({fmtMoney(stats.avgPerTrade, currencySymbol)})
                        </span>
                    </p>
                </div>
            </div>

            {/* GRÁFICO SVG INTERACTIVO ESTILO MYFXBOOK */}
            <div className="w-full bg-black/45 border border-white/10 rounded-2xl p-2 sm:p-3 overflow-x-auto">
                <svg
                    viewBox={`0 0 ${W} ${H}`}
                    className="w-full h-auto min-w-[320px] select-none"
                    onMouseLeave={() => setHoveredIdx(null)}
                >
                    <defs>
                        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.32" />
                            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
                        </linearGradient>
                    </defs>

                    {/* Rejilla horizontal + eje Y */}
                    {yTicks.map((tv, idx) => {
                        const y = toY(tv);
                        return (
                            <g key={idx}>
                                <line
                                    x1={padL}
                                    y1={y}
                                    x2={W - padR}
                                    y2={y}
                                    stroke="rgba(255,255,255,0.07)"
                                    strokeDasharray="4 4"
                                />
                                <text
                                    x={padL - 8}
                                    y={y + 4}
                                    textAnchor="end"
                                    fill="rgba(255,255,255,0.45)"
                                    fontSize="10"
                                    fontFamily="monospace"
                                >
                                    {tv >= 0 ? `+${tv.toFixed(0)}` : tv.toFixed(0)}
                                    {currencySymbol}
                                </text>
                            </g>
                        );
                    })}

                    {/* Línea base $0 */}
                    <line
                        x1={padL}
                        y1={zeroY}
                        x2={W - padR}
                        y2={zeroY}
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1.2"
                        strokeDasharray="6 4"
                    />

                    {/* Área sombreada y curva principal */}
                    <path d={areaPath} fill={`url(#${gradId})`} />
                    <polyline
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="2.8"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        points={polylineStr}
                    />

                    {/* Etiquetas eje X */}
                    {xTickIndices.map((idx) => (
                        <text
                            key={idx}
                            x={toX(idx)}
                            y={H - 10}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.45)"
                            fontSize="10"
                            fontFamily="monospace"
                        >
                            {fmtShortDate(chartSeries[idx].date)}
                        </text>
                    ))}

                    {/* Puntos y zonas interactivas */}
                    {chartSeries.map((pt, idx) => {
                        const cx = toX(idx);
                        const cy = toY(pt.cumulative);
                        const isHov = hoveredIdx === idx;
                        const isLast = idx === chartSeries.length - 1;
                        return (
                            <g key={idx}>
                                {isHov && (
                                    <line
                                        x1={cx}
                                        y1={padT}
                                        x2={cx}
                                        y2={H - padB}
                                        stroke="rgba(255,255,255,0.25)"
                                        strokeDasharray="3 3"
                                    />
                                )}
                                {(isHov || isLast || chartSeries.length <= 25) && (
                                    <circle
                                        cx={cx}
                                        cy={cy}
                                        r={isHov ? 5.5 : isLast ? 4.5 : 3}
                                        fill={pt.cumulative >= 0 ? "#22d38a" : "#f45266"}
                                        stroke="#0b0e16"
                                        strokeWidth="2"
                                    />
                                )}
                                <rect
                                    x={cx - Math.max(8, innerW / Math.max(chartSeries.length * 2, 1))}
                                    y={padT}
                                    width={Math.max(16, innerW / Math.max(chartSeries.length, 1))}
                                    height={innerH}
                                    fill="transparent"
                                    className="cursor-crosshair"
                                    onMouseEnter={() => setHoveredIdx(idx)}
                                    onClick={() => setHoveredIdx(idx)}
                                />
                            </g>
                        );
                    })}
                </svg>
            </div>

            {/* DESGLOSE MENSUAL (MES A MES) */}
            {stats.months.length > 0 && (
                <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                        <h4 className="text-[11px] font-black uppercase tracking-widest text-amber-300/90">
                            📊 Evolución Mes a Mes ({stats.months.length}{" "}
                            {stats.months.length === 1 ? "mes" : "meses"})
                        </h4>
                        <span className="text-[10px] text-white/40">
                            Ganancias Brutas: <b className="text-emerald-400">+{stats.grossProfit.toFixed(2)}{currencySymbol}</b> · Pérdidas Brutas: <b className="text-red-400">-{stats.grossLoss.toFixed(2)}{currencySymbol}</b>
                        </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {stats.months.map((m) => {
                            const pctBar = Math.max(8, Math.round((Math.abs(m.profit) / stats.maxAbsMonth) * 100));
                            const mWr = m.count > 0 ? ((m.wins / m.count) * 100).toFixed(0) : "0";
                            const mPos = m.profit >= 0;
                            return (
                                <div
                                    key={m.key}
                                    className="bg-black/35 border border-white/10 rounded-xl p-2.5 space-y-1.5"
                                >
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-black uppercase tracking-wider text-white/90">
                                            {m.label}
                                        </span>
                                        <span
                                            className={`font-mono font-black ${
                                                mPos ? "text-emerald-400" : "text-red-400"
                                            }`}
                                        >
                                            {fmtMoney(m.profit, currencySymbol)}
                                        </span>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${
                                                mPos ? "bg-emerald-400" : "bg-red-400"
                                            }`}
                                            style={{ width: `${pctBar}%` }}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between text-[10px] text-white/45 font-mono">
                                        <span>{m.count} ops ({m.wins}W / {m.losses}L)</span>
                                        <span>Acierto: {mWr}%</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </Card>
    );
}
