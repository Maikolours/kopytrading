"use client";

import { useState, useEffect, useMemo } from "react";
import { Card } from "./ui/Card";
import { EquityCurvePanel } from "./EquityCurvePanel";
import {
    Loader2,
    TrendingUp,
    TrendingDown,
    Calendar as CalendarIcon,
    ChevronLeft,
    ChevronRight,
    X,
    CheckCircle2,
    XCircle,
    BarChart3,
} from "lucide-react";

interface TradeItem {
    id: string;
    ticket: string;
    type: string;
    symbol: string;
    lots: number;
    openPrice: number;
    closePrice: number;
    profit: number;
    closedAt: string;
    account: string;
    isReal: boolean;
    purchaseId: string;
    botName: string;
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

interface PerformanceSectionProps {
    purchaseId?: string;
    botName?: string;
    purchases?: any[];
}

const MONTH_NAMES_ES = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
];

const WEEKDAYS_ES = ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"];

function toDateKey(year: number, monthIndex: number, day: number): string {
    const mm = String(monthIndex + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${year}-${mm}-${dd}`;
}

function formatLongDateES(dateKey: string): string {
    const [y, m, d] = dateKey.split("-").map(Number);
    if (!y || !m || !d) return dateKey;
    return `${d} de ${MONTH_NAMES_ES[m - 1]} de ${y}`;
}

function formatTimeES(iso: string): string {
    try {
        return new Date(iso).toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Europe/Madrid",
        });
    } catch {
        return "";
    }
}

export function PerformanceSection({
    purchaseId: initialPurchaseId,
    purchases = [],
}: PerformanceSectionProps) {
    const [data, setData] = useState<DaySummary[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedPurchaseId, setSelectedPurchaseId] = useState(initialPurchaseId || "");
    const [accountType, setAccountType] = useState<"all" | "real" | "demo">("all");
    const [isCentAccount, setIsCentAccount] = useState(false);

    const now = new Date();
    const [viewYear, setViewYear] = useState(now.getFullYear());
    const [viewMonth, setViewMonth] = useState(now.getMonth()); // 0..11
    const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);

    useEffect(() => {
        if (initialPurchaseId !== undefined) {
            setSelectedPurchaseId(initialPurchaseId);
        }
    }, [initialPurchaseId]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const params = new URLSearchParams();
                params.set("accountType", accountType);
                if (selectedPurchaseId) params.set("purchaseId", selectedPurchaseId);

                const res = await fetch(`/api/dashboard/performance?${params.toString()}`);
                const json = await res.json();
                if (json.dailyData) {
                    setData(json.dailyData);
                } else {
                    setData([]);
                }
            } catch (e) {
                console.error("Error fetching performance:", e);
                setData([]);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [selectedPurchaseId, accountType]);

    // Map YYYY-MM-DD -> DaySummary
    const dayMap = useMemo(() => {
        const map: Record<string, DaySummary> = {};
        data.forEach((d) => {
            map[d.date] = d;
        });
        return map;
    }, [data]);

    const todayKey = useMemo(() => {
        const t = new Date();
        return toDateKey(t.getFullYear(), t.getMonth(), t.getDate());
    }, []);

    // Month prefix YYYY-MM
    const monthPrefix = useMemo(() => {
        return `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}`;
    }, [viewYear, viewMonth]);

    const monthDaysData = useMemo(() => {
        return data.filter((d) => d.date.startsWith(monthPrefix));
    }, [data, monthPrefix]);

    const scaleValue = (val: number) => (isCentAccount ? val / 100 : val);
    const currency = isCentAccount ? "USC" : "$";

    // Monthly KPIs
    const monthStats = useMemo(() => {
        let profit = 0;
        let trades = 0;
        let wins = 0;
        let losses = 0;
        let greenDays = 0;
        let redDays = 0;
        let bestDay: number | null = null;
        let worstDay: number | null = null;

        monthDaysData.forEach((d) => {
            profit += d.profit;
            trades += d.count;
            wins += d.wins;
            losses += d.losses;
            if (d.profit > 0) greenDays += 1;
            else if (d.profit < 0) redDays += 1;
            if (bestDay === null || d.profit > bestDay) bestDay = d.profit;
            if (worstDay === null || d.profit < worstDay) worstDay = d.profit;
        });

        const winRate = trades > 0 ? Math.round((wins / trades) * 100) : 0;

        // Agrupar tickets cerrados simultáneamente (<= 10s en la misma licencia/cuenta) en ciclos/cestas
        const allMonthTrades: TradeItem[] = [];
        monthDaysData.forEach((d) => {
            if (Array.isArray(d.trades)) allMonthTrades.push(...d.trades);
        });
        allMonthTrades.sort((a, b) => {
            const ka = `${a.purchaseId}|${a.account}`;
            const kb = `${b.purchaseId}|${b.account}`;
            if (ka !== kb) return ka.localeCompare(kb);
            return new Date(a.closedAt).getTime() - new Date(b.closedAt).getTime();
        });

        let cyclesTotal = 0;
        let cyclesWon = 0;
        let cyclesLost = 0;
        let curKey = "";
        let curTime = 0;
        let curCycleProfit = 0;
        let hasActiveCycle = false;

        const flushCycle = () => {
            if (!hasActiveCycle) return;
            cyclesTotal += 1;
            if (curCycleProfit >= 0) cyclesWon += 1;
            else cyclesLost += 1;
        };

        allMonthTrades.forEach((t) => {
            const key = `${t.purchaseId}|${t.account}`;
            const ts = new Date(t.closedAt).getTime();
            if (!hasActiveCycle || key !== curKey || Math.abs(ts - curTime) > 10000) {
                flushCycle();
                curKey = key;
                curTime = ts;
                curCycleProfit = t.profit;
                hasActiveCycle = true;
            } else {
                curTime = ts;
                curCycleProfit += t.profit;
            }
        });
        flushCycle();

        const cycleWinRate = cyclesTotal > 0 ? Math.round((cyclesWon / cyclesTotal) * 100) : 0;

        return {
            profit: scaleValue(profit),
            trades,
            wins,
            losses,
            greenDays,
            redDays,
            winRate,
            cyclesTotal,
            cyclesWon,
            cyclesLost,
            cycleWinRate,
            bestDay: bestDay !== null ? scaleValue(bestDay) : null,
            worstDay: worstDay !== null ? scaleValue(worstDay) : null,
        };
    }, [monthDaysData, isCentAccount]);

    // Build calendar cells (Monday-first grid)
    const calendarCells = useMemo(() => {
        const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        // JS getDay(): 0=Sun, 1=Mon..6=Sat -> Monday-first offset: (getDay() + 6) % 7
        const startOffset = (firstDayOfMonth.getDay() + 6) % 7;

        const cells: Array<{ day: number | null; dateKey: string | null }> = [];
        for (let i = 0; i < startOffset; i++) {
            cells.push({ day: null, dateKey: null });
        }
        for (let d = 1; d <= daysInMonth; d++) {
            cells.push({ day: d, dateKey: toDateKey(viewYear, viewMonth, d) });
        }
        // Pad end to complete last row of 7
        while (cells.length % 7 !== 0) {
            cells.push({ day: null, dateKey: null });
        }
        return cells;
    }, [viewYear, viewMonth]);

    const goToPrevMonth = () => {
        setSelectedDayKey(null);
        if (viewMonth === 0) {
            setViewMonth(11);
            setViewYear((y) => y - 1);
        } else {
            setViewMonth((m) => m - 1);
        }
    };

    const goToNextMonth = () => {
        setSelectedDayKey(null);
        if (viewMonth === 11) {
            setViewMonth(0);
            setViewYear((y) => y + 1);
        } else {
            setViewMonth((m) => m + 1);
        }
    };

    const goToToday = () => {
        const t = new Date();
        setViewYear(t.getFullYear());
        setViewMonth(t.getMonth());
        setSelectedDayKey(null);
    };

    const selectedBotDetails = useMemo(() => {
        return purchases.find((p) => p.id === selectedPurchaseId);
    }, [purchases, selectedPurchaseId]);

    const { activePurchasesList, inactivePurchasesList } = useMemo(() => {
        const nowMs = Date.now();
        const active: any[] = [];
        const inactive: any[] = [];
        purchases.forEach((p) => {
            const isOnline = p.lastSync && Math.abs(nowMs - new Date(p.lastSync).getTime()) < 300000;
            if (isOnline) active.push(p);
            else inactive.push(p);
        });
        return { activePurchasesList: active, inactivePurchasesList: inactive };
    }, [purchases]);

    const selectedDaySummary = selectedDayKey ? dayMap[selectedDayKey] : null;

    const maxBarAbs = useMemo(() => {
        const values = monthDaysData.map((d) => Math.abs(scaleValue(d.profit)));
        return Math.max(...values, 1);
    }, [monthDaysData, isCentAccount]);

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* CABECERA Y FILTROS */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div className="space-y-2.5 flex-1">
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase flex items-center gap-2.5">
                        <div className="w-1.5 h-7 bg-brand-light rounded-full" />
                        Calendario y Trayectoria
                        {selectedBotDetails && (
                            <span className="text-brand-light text-base sm:text-lg font-extrabold">
                                · {selectedBotDetails.botProduct?.name}
                            </span>
                        )}
                    </h3>

                    <div className="relative max-w-md">
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.18em] mb-1 block ml-1">
                            Filtrar por Bot
                        </label>
                        <select
                            value={selectedPurchaseId}
                            onChange={(e) => {
                                setSelectedPurchaseId(e.target.value);
                                setSelectedDayKey(null);
                            }}
                            className="w-full bg-white/5 border border-white/15 hover:border-brand-light/50 rounded-xl px-4 py-2.5 text-sm font-bold text-white appearance-none focus:outline-none focus:ring-2 focus:ring-brand-light/30 transition-all cursor-pointer"
                        >
                            <option value="" className="bg-neutral-900">
                                📊 TODOS MIS BOTS (RESUMEN GLOBAL)
                            </option>
                            {activePurchasesList.length > 0 && (
                                <optgroup label="🟢 BOTS ACTIVOS (ONLINE)" className="bg-neutral-950 text-emerald-400">
                                    {activePurchasesList.map((p) => (
                                        <option key={p.id} value={p.id} className="bg-neutral-900 text-white">
                                            🟢 {p.botProduct?.name?.toUpperCase() || "BOT"} (ID: {p.id.slice(-6).toUpperCase()})
                                        </option>
                                    ))}
                                </optgroup>
                            )}
                            {inactivePurchasesList.length > 0 && (
                                <optgroup label="⚪ OTROS BOTS / INACTIVOS" className="bg-neutral-950 text-white/50">
                                    {inactivePurchasesList.map((p) => (
                                        <option key={p.id} value={p.id} className="bg-neutral-900 text-white/80">
                                            {p.botProduct?.name?.toUpperCase() || "BOT"} (ID: {p.id.slice(-6).toUpperCase()})
                                        </option>
                                    ))}
                                </optgroup>
                            )}
                        </select>
                        <div className="absolute right-3.5 bottom-3 pointer-events-none text-white/30 text-xs">
                            ▼
                        </div>
                    </div>
                </div>

                {/* FILTRO CUENTA (TODAS / REAL / DEMO) + CENT */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                        {(
                            [
                                { id: "all", label: "TODAS" },
                                { id: "real", label: "REAL" },
                                { id: "demo", label: "DEMO" },
                            ] as const
                        ).map((opt) => (
                            <button
                                key={opt.id}
                                type="button"
                                onClick={() => setAccountType(opt.id)}
                                className={`px-3.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                                    accountType === opt.id
                                        ? opt.id === "real"
                                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                                            : opt.id === "demo"
                                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                                            : "bg-brand/30 text-white border border-brand-light/40"
                                        : "text-white/40 hover:text-white/80"
                                }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsCentAccount(!isCentAccount)}
                        className={`px-3.5 py-2 rounded-xl text-[10px] font-black tracking-wider transition-all border flex items-center gap-2 ${
                            isCentAccount
                                ? "bg-brand/20 border-brand-light text-white"
                                : "bg-white/5 border-white/10 text-white/40 hover:text-white/70"
                        }`}
                        title="Activar si tu cuenta es en centavos (USC) para dividir entre 100"
                    >
                        <span
                            className={`w-2.5 h-2.5 rounded-full border ${
                                isCentAccount ? "bg-brand-light border-brand-light" : "border-white/30"
                            }`}
                        />
                        CENT ÷100
                    </button>
                </div>
            </div>

            {/* GRÁFICO DE TRAYECTORIA ESTILO MYFXBOOK + RESUMEN TIPO BACKTEST */}
            {!loading && (
                <EquityCurvePanel
                    data={isCentAccount ? data.map((d) => ({ ...d, profit: Number((d.profit / 100).toFixed(2)), trades: (d.trades || []).map((t) => ({ ...t, profit: Number((t.profit / 100).toFixed(2)) })) })) : data}
                    currencySymbol="$"
                    selectedLabel={selectedBotDetails?.botProduct?.name || "Todos los bots operativos"}
                />
            )}

            {/* RESUMEN MENSUAL (4 KPIS - Responsive Móvil / Tablet / Desktop) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <Card className="glass-card bg-black/70 border-white/10 p-4 sm:p-5 rounded-2xl">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-1">
                        Resultado {MONTH_NAMES_ES[viewMonth]}
                    </span>
                    <div
                        className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${
                            monthStats.profit > 0
                                ? "text-emerald-400"
                                : monthStats.profit < 0
                                ? "text-red-400"
                                : "text-white/70"
                        }`}
                    >
                        {monthStats.profit > 0 ? "+" : ""}
                        {monthStats.profit.toFixed(2)}
                        <span className="text-xs ml-1 opacity-60">{currency}</span>
                    </div>
                    <span className="text-[10px] text-white/35 font-semibold mt-1 block">
                        {monthDaysData.length} {monthDaysData.length === 1 ? "día operado" : "días operados"}
                    </span>
                </Card>

                <Card className="glass-card bg-black/70 border-white/10 p-4 sm:p-5 rounded-2xl">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-1">
                        Ciclos y Operaciones
                    </span>
                    <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                            {monthStats.cyclesTotal}
                        </span>
                        {monthStats.cyclesTotal > 0 && (
                            <span className="text-[11px] font-black text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                                {monthStats.cycleWinRate}% en positivo
                            </span>
                        )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1.5 text-[11px] font-bold">
                        <span className="text-emerald-400">✓ {monthStats.cyclesWon} ciclos +</span>
                        <span className="text-red-400">✗ {monthStats.cyclesLost} ciclos −</span>
                    </div>
                    <span className="text-[10px] text-white/35 font-semibold mt-1 block">
                        {monthStats.trades} tickets MT5 ({monthStats.winRate}% por ticket)
                    </span>
                </Card>

                <Card className="glass-card bg-black/70 border-white/10 p-4 sm:p-5 rounded-2xl">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-1">
                        Días Verde vs. Rojo
                    </span>
                    <div className="flex items-center gap-4 mt-1">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                            <span className="text-2xl font-black font-mono text-emerald-400">
                                {monthStats.greenDays}
                            </span>
                        </div>
                        <span className="text-white/20 font-black">/</span>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.6)]" />
                            <span className="text-2xl font-black font-mono text-red-400">
                                {monthStats.redDays}
                            </span>
                        </div>
                    </div>
                    <span className="text-[10px] text-white/35 font-semibold mt-1.5 block">
                        Balance diario de sesiones
                    </span>
                </Card>

                <Card className="glass-card bg-black/70 border-white/10 p-4 sm:p-5 rounded-2xl">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-1">
                        Mejor / Peor Día
                    </span>
                    <div className="space-y-1 mt-1">
                        <div className="flex items-center justify-between text-xs font-mono font-bold">
                            <span className="text-white/40 text-[10px] uppercase">Mejor</span>
                            <span className="text-emerald-400">
                                {monthStats.bestDay !== null
                                    ? `${monthStats.bestDay >= 0 ? "+" : ""}${monthStats.bestDay.toFixed(2)} ${currency}`
                                    : "—"}
                            </span>
                        </div>
                        <div className="flex items-center justify-between text-xs font-mono font-bold">
                            <span className="text-white/40 text-[10px] uppercase">Peor</span>
                            <span className="text-red-400">
                                {monthStats.worstDay !== null && monthStats.worstDay < 0
                                    ? `${monthStats.worstDay.toFixed(2)} ${currency}`
                                    : "—"}
                            </span>
                        </div>
                    </div>
                </Card>
            </div>

            {/* CALENDARIO VISUAL MENSUAL */}
            <Card className="glass-card bg-black/80 border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                {/* Barra de navegación del mes */}
                <div className="p-4 sm:p-5 border-b border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 sm:gap-3">
                        <button
                            type="button"
                            onClick={goToPrevMonth}
                            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all"
                            aria-label="Mes anterior"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="min-w-[165px] text-center">
                            <h4 className="text-base sm:text-lg font-black uppercase tracking-wide text-white flex items-center justify-center gap-2">
                                <CalendarIcon className="w-4 h-4 text-brand-light" />
                                {MONTH_NAMES_ES[viewMonth]} {viewYear}
                            </h4>
                        </div>
                        <button
                            type="button"
                            onClick={goToNextMonth}
                            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all"
                            aria-label="Mes siguiente"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={goToToday}
                            className="px-3 py-1.5 rounded-lg bg-brand/20 hover:bg-brand/30 border border-brand-light/40 text-[10px] font-black uppercase tracking-wider text-brand-light transition-all"
                        >
                            Hoy
                        </button>
                    </div>

                    {/* Leyenda rápida */}
                    <div className="flex items-center gap-4 text-[10px] font-bold text-white/50">
                        <span className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded bg-emerald-500/40 border border-emerald-400" />
                            Día positivo
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded bg-red-500/40 border border-red-400" />
                            Día negativo
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center p-16">
                        <Loader2 className="w-10 h-10 animate-spin text-brand-light opacity-60 mb-3" />
                        <span className="text-xs font-black uppercase tracking-[0.25em] text-white/30">
                            Cargando Calendario...
                        </span>
                    </div>
                ) : (
                    <div className="p-2 sm:p-5">
                        {/* Cabecera días de la semana */}
                        <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-1.5 sm:mb-2">
                            {WEEKDAYS_ES.map((wd) => (
                                <div
                                    key={wd}
                                    className="text-center text-[9px] sm:text-[10px] font-black tracking-wider sm:tracking-widest text-white/40 py-1"
                                >
                                    {wd}
                                </div>
                            ))}
                        </div>

                        {/* Cuadrícula de días */}
                        <div className="grid grid-cols-7 gap-1 sm:gap-2">
                            {calendarCells.map((cell, idx) => {
                                if (!cell.day || !cell.dateKey) {
                                    return (
                                        <div
                                            key={`empty-${idx}`}
                                            className="min-h-[58px] sm:min-h-[88px] md:min-h-[94px] rounded-lg sm:rounded-xl bg-white/[0.01] border border-white/[0.03]"
                                        />
                                    );
                                }

                                const summary = dayMap[cell.dateKey];
                                const isToday = cell.dateKey === todayKey;
                                const isSelected = cell.dateKey === selectedDayKey;
                                const hasTrades = Boolean(summary && summary.count > 0);
                                const scaledProfit = summary ? scaleValue(summary.profit) : 0;
                                const isPositive = hasTrades && scaledProfit >= 0;
                                const isNegative = hasTrades && scaledProfit < 0;

                                return (
                                    <button
                                        key={cell.dateKey}
                                        type="button"
                                        disabled={!hasTrades}
                                        onClick={() =>
                                            hasTrades &&
                                            setSelectedDayKey(isSelected ? null : cell.dateKey)
                                        }
                                        className={`relative min-h-[58px] sm:min-h-[88px] md:min-h-[94px] p-1 sm:p-2.5 rounded-lg sm:rounded-xl border text-left flex flex-col justify-between transition-all overflow-hidden ${
                                            isPositive
                                                ? "bg-emerald-500/15 border-emerald-500/40 hover:bg-emerald-500/25 hover:border-emerald-400 cursor-pointer"
                                                : isNegative
                                                ? "bg-red-500/15 border-red-500/40 hover:bg-red-500/25 hover:border-red-400 cursor-pointer"
                                                : "bg-white/[0.02] border-white/[0.06] cursor-default"
                                        } ${
                                            isSelected
                                                ? "ring-2 ring-brand-light scale-[1.02] z-10 shadow-lg shadow-brand/20"
                                                : ""
                                        } ${
                                            isToday && !isSelected
                                                ? "ring-1 ring-white/40"
                                                : ""
                                        }`}
                                    >
                                        {/* Número de día */}
                                        <div className="flex items-center justify-between w-full">
                                            <span
                                                className={`text-[10px] sm:text-xs font-black ${
                                                    isToday
                                                        ? "bg-brand text-white px-1.5 py-0.5 rounded-md"
                                                        : hasTrades
                                                        ? "text-white/90"
                                                        : "text-white/30"
                                                }`}
                                            >
                                                {cell.day}
                                            </span>
                                            {hasTrades && (
                                                <span className="hidden sm:inline-block text-[9px] font-black px-1.5 py-0.5 rounded bg-black/40 text-white/70">
                                                    {summary.count} {summary.count === 1 ? "op" : "ops"}
                                                </span>
                                            )}
                                        </div>

                                        {/* Datos del día */}
                                        {hasTrades ? (
                                            <div className="mt-1 space-y-0.5">
                                                <div
                                                    className={`text-[9.5px] sm:text-sm font-black font-mono leading-tight truncate ${
                                                        isPositive ? "text-emerald-300" : "text-red-300"
                                                    }`}
                                                >
                                                    {scaledProfit >= 0 ? "+" : ""}
                                                    {scaledProfit.toFixed(2)}
                                                    <span className="text-[9px] opacity-70 ml-0.5">
                                                        {currency}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1 text-[9px] sm:text-[10px] font-extrabold leading-none">
                                                    <span className="text-emerald-400">
                                                        {summary.wins}G
                                                    </span>
                                                    <span className="text-white/30">/</span>
                                                    <span className="text-red-400">
                                                        {summary.losses}P
                                                    </span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="text-[9px] text-white/10 font-mono hidden sm:block">
                                                —
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Aviso amigable si todavía no hay operaciones cerradas en este mes */}
                        {monthDaysData.length === 0 && (
                            <div className="mt-4 p-4 rounded-2xl bg-white/[0.03] border border-dashed border-white/10 text-center">
                                <p className="text-xs sm:text-sm font-bold text-white/70">
                                    Sin operaciones cerradas registradas en {MONTH_NAMES_ES[viewMonth]} {viewYear}
                                </p>
                                <p className="text-[11px] text-white/40 mt-1">
                                    En cuanto tus bots cierren operaciones en MetaTrader 5, cada día aparecerá aquí automáticamente en verde o rojo con el recuento de ganadas y perdidas.
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </Card>

            {/* DETALLE DEL DÍA SELECCIONADO */}
            {selectedDaySummary && (
                <Card className="glass-card bg-black/90 border-brand-light/40 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="p-4 sm:p-5 border-b border-white/10 bg-brand/10 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <div className="flex items-center gap-2">
                                <CalendarIcon className="w-4 h-4 text-brand-light" />
                                <h4 className="text-sm sm:text-base font-black text-white uppercase tracking-wide">
                                    {formatLongDateES(selectedDaySummary.date)}
                                </h4>
                            </div>
                            <p className="text-xs text-white/60 mt-0.5">
                                {selectedDaySummary.count} operaciones cerradas ·{" "}
                                <span className="text-emerald-400 font-bold">
                                    {selectedDaySummary.wins} ganadas
                                </span>{" "}
                                ·{" "}
                                <span className="text-red-400 font-bold">
                                    {selectedDaySummary.losses} perdidas
                                </span>
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <span
                                className={`text-xl sm:text-2xl font-black font-mono ${
                                    scaleValue(selectedDaySummary.profit) >= 0
                                        ? "text-emerald-400"
                                        : "text-red-400"
                                }`}
                            >
                                {scaleValue(selectedDaySummary.profit) >= 0 ? "+" : ""}
                                {scaleValue(selectedDaySummary.profit).toFixed(2)} {currency}
                            </span>
                            <button
                                type="button"
                                onClick={() => setSelectedDayKey(null)}
                                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all"
                                aria-label="Cerrar detalle"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-white/[0.03] text-white/40 uppercase text-[10px] font-black tracking-wider">
                                <tr>
                                    <th className="py-3 px-4">Hora</th>
                                    <th className="py-3 px-4">Bot</th>
                                    <th className="py-3 px-4">Activo</th>
                                    <th className="py-3 px-4">Tipo</th>
                                    <th className="py-3 px-4">Lotes</th>
                                    <th className="py-3 px-4 text-right">Resultado</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {selectedDaySummary.trades
                                    .slice()
                                    .reverse()
                                    .map((t) => {
                                        const tp = scaleValue(t.profit);
                                        return (
                                            <tr
                                                key={t.id}
                                                className="hover:bg-white/[0.03] transition-colors"
                                            >
                                                <td className="py-3 px-4 font-mono text-white/60">
                                                    {formatTimeES(t.closedAt)}
                                                </td>
                                                <td className="py-3 px-4 font-bold text-white/90">
                                                    {t.botName}
                                                    <span className="ml-1.5 text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-white/50 uppercase">
                                                        {t.isReal ? "REAL" : "DEMO"}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 font-mono font-bold text-white">
                                                    {t.symbol}
                                                </td>
                                                <td className="py-3 px-4">
                                                    <span
                                                        className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                                                            t.type.toUpperCase().includes("BUY")
                                                                ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                                                                : "bg-red-500/15 text-red-300 border border-red-500/30"
                                                        }`}
                                                    >
                                                        {t.type}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 font-mono text-white/70">
                                                    {t.lots.toFixed(2)}
                                                </td>
                                                <td className="py-3 px-4 text-right font-mono font-black">
                                                    <span
                                                        className={`inline-flex items-center gap-1 ${
                                                            tp >= 0
                                                                ? "text-emerald-400"
                                                                : "text-red-400"
                                                        }`}
                                                    >
                                                        {tp >= 0 ? (
                                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                                        ) : (
                                                            <XCircle className="w-3.5 h-3.5" />
                                                        )}
                                                        {tp >= 0 ? "+" : ""}
                                                        {tp.toFixed(2)} {currency}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* GRÁFICO DE BARRAS DEL MES (cuando haya datos) */}
            {monthDaysData.length > 0 && (
                <Card className="glass-card bg-black/80 border-white/10 p-5 sm:p-6 rounded-3xl">
                    <div className="flex items-center justify-between mb-5">
                        <h4 className="text-[11px] text-white/50 uppercase font-black tracking-[0.18em] flex items-center gap-2">
                            <BarChart3 className="w-4 h-4 text-brand-light" />
                            Evolución Diaria · {MONTH_NAMES_ES[viewMonth]} {viewYear}
                        </h4>
                        <span className="text-[10px] text-white/30 font-bold">
                            Pulsa cualquier barra o día del calendario para ver el detalle
                        </span>
                    </div>
                    <div className="h-36 flex items-end gap-1.5 sm:gap-2 px-1 pb-2 border-b border-white/10">
                        {monthDaysData.map((d) => {
                            const val = scaleValue(d.profit);
                            const pct = Math.max((Math.abs(val) / maxBarAbs) * 100, 10);
                            return (
                                <button
                                    key={d.date}
                                    type="button"
                                    onClick={() => setSelectedDayKey(d.date)}
                                    className="flex-1 group/bar relative h-full flex items-end cursor-pointer"
                                >
                                    <div
                                        className={`w-full rounded-t-lg transition-all duration-300 ${
                                            val >= 0
                                                ? "bg-emerald-500/40 group-hover/bar:bg-emerald-400"
                                                : "bg-red-500/40 group-hover/bar:bg-red-400"
                                        }`}
                                        style={{ height: `${pct}%` }}
                                    />
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2.5 bg-black/95 border border-white/20 rounded-xl text-[10px] font-black text-white opacity-0 group-hover/bar:opacity-100 pointer-events-none z-40 whitespace-nowrap shadow-2xl">
                                        <div className="text-white/50">{d.date}</div>
                                        <div className={val >= 0 ? "text-emerald-400" : "text-red-400"}>
                                            {val >= 0 ? "+" : ""}
                                            {val.toFixed(2)} {currency}
                                        </div>
                                        <div className="text-[9px] text-white/50">
                                            {d.count} ops ({d.wins}G / {d.losses}P)
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </Card>
            )}
        </div>
    );
}
