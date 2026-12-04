"use client";

import { useState, useEffect, useMemo } from "react";
import { Button } from "./ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import { 
    Activity, 
    TrendingUp, 
    TrendingDown, 
    Zap, 
    ShieldAlert, 
    Coins, 
    BarChart3,
    ArrowUpRight,
    ArrowDownRight,
    RefreshCw,
    Settings2,
    ShieldCheck,
    Clock,
    Target,
    Save,
    ChevronDown,
    Lock,
    RotateCcw
} from "lucide-react";

interface BotRemoteControlProps {
    purchaseId: string;
    botName: string;
    account: string;
    symbol?: string;
    isOnline?: boolean;
    theme?: any;
    initialData?: any;
    isOwner?: boolean;
    isReal?: boolean;
}

export function BotRemoteControl({ 
    purchaseId, 
    botName, 
    account, 
    symbol,
    isOnline: initialOnline, 
    theme,
    initialData,
    isOwner = false,
    isReal = false
}: BotRemoteControlProps) {
    const [loading, setLoading] = useState<string | null>(null);
    const [statusMsg, setStatusMsg] = useState<string | null>(null);
    const [botData, setBotData] = useState<any>(initialData || null);
    const [refreshing, setRefreshing] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [mounted, setMounted] = useState(false);

    // ESTADOS LOCALES (Opción B: Guardar Cambios)
    const [localSettings, setLocalSettings] = useState<any>({
        sl: 250,
        tp: 500,
        be: 150,
        tra: 100,
        lkb: 48,
        tf_trend: "PERIOD_H1",
        tf_fibo: "PERIOD_M15",
        tf_entry: "PERIOD_M5",
        mode: 1,
        dir: 2,
        exec: 1, // 0: Market, 1: Limit
        insights_on: true,
        lote_manual: 0.08,
        max_reentries: 8,
        casOn: true,
        usar_sl_equidad: false,
        dd_max: 20.0
    });

    const [showAdvanced, setShowAdvanced] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const isAsian = botName?.toLowerCase()?.includes("asian") || false;
    const isGold = botName?.toLowerCase()?.includes("gold") || botName?.toLowerCase()?.includes("yane") || botName?.toLowerCase()?.includes("ametralladora") || botData?.symbol === "XAUUSD";
    const isYane = !isAsian && (botName?.toLowerCase()?.includes("yane") || isGold);

    useEffect(() => {
        fetchBotData();
        const interval = setInterval(() => { if (typeof document !== "undefined" && document.hidden) return; fetchBotData(); }, 15000);
        return () => clearInterval(interval);
    }, [purchaseId, account, symbol]);

    const fetchBotData = async () => {
        setRefreshing(true);
        try {
            const symbolParam = symbol ? `&symbol=${symbol}` : "";
            const res = await fetch(`/api/purchase/${purchaseId}/settings?account=${account}${symbolParam}`);
            if (res.ok) {
                const data = await res.json();
                setBotData(data);
                // Si no estamos cargando (aplicando), actualizamos los locales con la telemetría real del bot
                if (!loading) {
                    setLocalSettings({
                        sl: data.sl || 250,
                        tp: data.tp || 500,
                        be: data.be || 150,
                        tra: data.tra || 100,
                        lkb: data.lkb || 25,
                        tf_trend: data.tf_trend || "PERIOD_H1",
                        tf_fibo: data.tf_fibo || "PERIOD_M15",
                        tf_entry: data.tf_entry || "PERIOD_M5",
                        mode: data.mode !== undefined ? data.mode : 1,
                        dir: data.dir !== undefined ? data.dir : 2,
                        insights_on: data.insights_on !== undefined ? data.insights_on : true,
                        lote_manual: data.lote_manual !== undefined ? data.lote_manual : (data.loteAtaque !== undefined ? data.loteAtaque : 0.01),
                        max_reentries: data.max_reentries !== undefined ? data.max_reentries : (data.maxSOS !== undefined ? data.maxSOS : 2),
                        distancia_sos: data.distancia_sos !== undefined ? data.distancia_sos : (data.distanciaSOS !== undefined ? data.distanciaSOS : 30.0),
                        profit_flush: data.profit_flush !== undefined ? data.profit_flush : (data.profitFlush !== undefined ? data.profitFlush : 5.0),
                        profit_cosecha: data.profit_cosecha !== undefined ? data.profit_cosecha : (data.profitSOS !== undefined ? data.profitSOS : 0.75),
                        profit_be: data.profit_be !== undefined ? data.profit_be : (data.profitBE !== undefined ? data.profitBE : 0.50),
                        casOn: data.casOn !== undefined ? data.casOn : true,
                        usar_sl_equidad: data.usar_sl_equidad !== undefined ? data.usar_sl_equidad : true,
                        dd_max: data.dd_max !== undefined ? data.dd_max : (data.slPorcentaje !== undefined ? data.slPorcentaje : 15.0),
                        hora_cierre_viernes: data.hora_cierre_viernes !== undefined ? data.hora_cierre_viernes : (data.horaCierreViernes !== undefined ? data.horaCierreViernes : 21)
                    });
                }
            }
        } catch (error) {
            console.error("Error fetching bot data:", error);
        } finally {
            setRefreshing(false);
        }
    };

    const handleApplySettings = async () => {
        setLoading("APPLY");
        setStatusMsg("Sincronizando con MT5...");
        try {
            const res = await fetch("/api/remote-control", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    purchaseId, 
                    command: "SET_SETTING", 
                    value: JSON.stringify(localSettings)
                })
            });

            if (res.ok) {
                setStatusMsg("✅ Configuración enviada!");
                setTimeout(() => setStatusMsg(null), 3000);
            } else {
                setStatusMsg("❌ Error de comunicación.");
            }
        } catch (error) {
            setStatusMsg("❌ Error de red.");
        } finally {
            setLoading(null);
        }
    };

    const handleResetToSafeConfig = async () => {
        setLoading("APPLY");
        setStatusMsg("Restableciendo valores seguros...");
        
        // Conservamos los valores fijos optimizados por Maiko
        const safeSettings = {
            ...localSettings,
            lote_manual: 0.08,
            max_reentries: 8,
            casOn: true,
            usar_sl_equidad: false,
            dd_max: 20.0,
            sl: 250,
            tp: 500,
            be: 150,
            tra: 100,
            lkb: 48,
            tf_trend: "PERIOD_H1",
            tf_fibo: "PERIOD_M15",
            tf_entry: "PERIOD_M5",
            mode: 1,
            dir: 2,
            exec: 1,
            insights_on: true
        };
        
        setLocalSettings(safeSettings);
        
        try {
            const res = await fetch("/api/remote-control", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    purchaseId, 
                    command: "SET_SETTING", 
                    value: JSON.stringify(safeSettings)
                })
            });

            if (res.ok) {
                setStatusMsg("✅ ¡Configuración segura aplicada!");
                setTimeout(() => setStatusMsg(null), 3000);
            } else {
                setStatusMsg("❌ Error al aplicar configuración segura.");
            }
        } catch (error) {
            setStatusMsg("❌ Error de red.");
        } finally {
            setLoading(null);
        }
    };

    const displayNarrative = useMemo(() => {
        if (isOwner) return botData?.narrative || "Sincronizando narrativa...";
        if (!botData?.narrative) return "Sincronizando narrativa...";
        
        const containsTech = /bos|ote|fibo|orderblock|fvg|breaker|liquidity|rsl/i.test(botData.narrative);
        if (containsTech) {
            return "🎯 Estrategia institucional activa. El bot está analizando rangos de alta precisión buscando zonas óptimas de oferta y demanda en tiempo real.";
        }
        return botData.narrative;
    }, [botData?.narrative, isOwner]);

    const displayStatus = useMemo(() => {
        if (isOwner) return botData?.status || "BUSCANDO...";
        if (!botData?.status) return "BUSCANDO...";
        
        const containsTech = /bos|ote|fibo|orderblock|fvg|breaker|liquidity/i.test(botData.status);
        if (containsTech) {
            return "CICLO ACTIVO ⚡";
        }
        return botData.status;
    }, [botData?.status, isOwner]);

    const sendAction = async (command: string, value?: string) => {
        setLoading(command);
        try {
            await fetch("/api/remote-control", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ purchaseId, command, value })
            });
            setStatusMsg(`Orden ${command} enviada.`);
            setTimeout(() => setStatusMsg(null), 2000);
        } catch (e) {
            setStatusMsg("Error.");
        } finally {
            setLoading(null);
        }
    };

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
    };

    const isActualOnline = useMemo(() => {
        if (!botData) return initialOnline;
        if (!botData.lastUpdate) return initialOnline;
        const lastUpdateTime = new Date(botData.lastUpdate).getTime();
        if (isNaN(lastUpdateTime)) return initialOnline;
        return (Date.now() - lastUpdateTime) < 1200000; // 20 minutos de ventana
    }, [botData, initialOnline]);

    const TimeframeOption = ({ label, value, current, setter, keyName }: any) => (
        <button 
            onClick={() => setter({ ...current, [keyName]: value })}
            className={`px-1.5 py-1 text-[8px] font-black rounded border transition-all ${
                current[keyName] === value 
                ? 'bg-brand/30 border-brand-light text-brand-light' 
                : 'bg-white/5 border-white/10 text-white/40 hover:text-white'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="w-full flex justify-center py-1 sm:py-4">
            <div className={`w-full max-w-full rounded-2xl bg-black/40 border border-white/10 shadow-2xl flex flex-col backdrop-blur-xl relative overflow-hidden mx-auto`}>
                <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-brand/20 to-transparent blur-3xl opacity-20 pointer-events-none`} />
                
                {/* HEADER */}
                <div className="p-3 sm:p-4 border-b border-white/5">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl bg-brand/10 border border-brand/20 text-brand-light shadow-[0_0_15px_rgba(36,206,203,0.2)]`}>
                                <Target size={16} className={isActualOnline ? 'animate-pulse' : ''} />
                            </div>
                            <div>
                                <h4 className="text-[11px] font-black uppercase tracking-widest text-white leading-none">
                                    {botName || "MAIKO SNIPER PRO"}
                                </h4>
                                <p className="text-[8px] font-bold text-brand-light mt-1 tracking-tighter">
                                    v{botData?.version || "13.92"} MAIKO ENGINE
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                             {botData?.diasRestantes !== undefined && (
                                 <div className={`px-2 py-0.5 mr-2 rounded border text-[8px] font-bold tracking-widest uppercase ${botData?.trialExpirado ? 'bg-red-900/80 text-red-400 border-red-500' : 'bg-yellow-900/80 text-yellow-400 border-yellow-500'}`}>
                                     {botData?.trialExpirado ? "TRIAL EXPIRADO" : `TRIAL: ${botData?.diasRestantes} DÍAS`}
                                 </div>
                             )}
                             <div className="flex flex-col items-end">
                                <span className={`text-[7px] font-black tracking-widest ${isActualOnline ? 'text-success' : 'text-white/20'}`}>
                                    {isActualOnline ? 'ONLINE' : 'OFFLINE'}
                                </span>
                                {refreshing && <RefreshCw size={8} className="animate-spin text-white/20 mt-0.5" />}
                             </div>
                             <div className={`w-1.5 h-1.5 rounded-full ${isActualOnline ? 'bg-success shadow-[0_0_8px_#22c55e]' : 'bg-white/20'}`} />
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-2 py-1.5 bg-white/5 rounded-lg border border-white/5">
                        <div className="flex items-center gap-1.5">
                            <ShieldCheck size={10} className="text-white/30" />
                            <span className="text-[8px] font-bold text-white/40 tracking-wider">ID: {purchaseId.substring(0,8)}...</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock size={10} className="text-white/30" />
                            <span className="text-[8px] font-black text-white/60 tracking-wider uppercase font-mono">{botData?.symbol || "---"} {botData?.tf || "---"}</span>
                        </div>
                    </div>
                </div>

                {/* TELEMETRY CARDS */}
                <div className="p-2 sm:p-4 grid grid-cols-2 gap-1.5 sm:gap-3 w-full min-w-0 max-w-full">
                    <div className="col-span-2 p-2.5 sm:p-5 rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-between group gap-2 w-full min-w-0 overflow-hidden">
                        <div className="space-y-0.5 sm:space-y-1 min-w-0 flex-1">
                            <p className="text-[8px] sm:text-[10px] uppercase font-black tracking-wider sm:tracking-[0.2em] text-white/30 leading-none">PROFIT HOY</p>
                            <h3 className={`text-lg min-[380px]:text-xl sm:text-4xl font-black tracking-tight sm:tracking-tighter flex items-center gap-1 sm:gap-2 ${botData?.pnl_today >= 0 ? 'text-success' : 'text-danger'}`}>
                                {botData?.pnl_today >= 0 ? <TrendingUp size={18} className="shrink-0" /> : <TrendingDown size={18} className="shrink-0" />}
                                <span className="truncate">{formatCurrency(botData?.pnl_today || 0)}</span>
                            </h3>
                        </div>
                        <div className="text-right space-y-0.5 sm:space-y-1 shrink-0 max-w-[45%]">
                            <p className="text-[8px] sm:text-[10px] uppercase font-black tracking-wider sm:tracking-[0.2em] text-white/30 leading-none">EQUIDAD</p>
                            <p className="text-xs min-[380px]:text-sm sm:text-lg font-black text-white group-hover:text-brand-light transition-colors truncate">{formatCurrency(botData?.equity || 0)}</p>
                        </div>
                    </div>

                    {/* BANNER DORADO: META DIARIA ALCANZADA */}
                    {(botData?.status?.toUpperCase()?.includes("META") || botData?.narrative?.toUpperCase()?.includes("META DIARIA")) && (
                        <div className="col-span-2 p-2.5 sm:p-3.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-yellow-400/15 to-emerald-500/20 border border-amber-400/50 flex items-center justify-between gap-2 shadow-lg shadow-amber-500/10">
                            <div className="flex items-center gap-2 min-w-0">
                                <span className="text-base sm:text-lg shrink-0">🏆</span>
                                <div className="min-w-0">
                                    <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-amber-300 leading-tight">
                                        META DIARIA ALCANZADA
                                    </p>
                                    <p className="text-[10px] sm:text-xs text-slate-200 font-medium truncate">
                                        Objetivo cumplido · En descanso hasta mañana
                                    </p>
                                </div>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[8px] font-black uppercase tracking-wider shrink-0">
                                OK
                            </span>
                        </div>
                    )}

                    {/* MOSTRAR PLAN DE ATAQUE / NARRATIVA SOLO SI APORTA VALOR Y NO DICE SIMPLEMENTE APAGADO */}
                    {botData?.narrative && !botData?.narrative?.toUpperCase()?.includes("APAGADO") && (
                        <div className="col-span-2 p-2 sm:p-4 rounded-xl bg-brand/5 border border-brand/20 space-y-1 w-full min-w-0 overflow-hidden">
                             <p className="text-[8px] sm:text-[9px] uppercase font-black tracking-widest text-brand-light flex items-center gap-1">
                                <Target size={11} className="shrink-0" /> NARRATIVA INSTITUCIONAL
                            </p>
                            <p className={`text-[11px] sm:text-sm font-bold leading-tight ${botData?.narrative?.includes("🎯") || botData?.narrative?.includes("⚡") ? "text-white" : "text-white/70"}`}>
                                {displayNarrative}
                            </p>
                        </div>
                    )}

                    <div className="p-2 sm:p-4 rounded-xl bg-white/5 border border-white/5 space-y-1 min-w-0 overflow-hidden">
                        <p className="text-[7px] min-[380px]:text-[8px] sm:text-[9px] uppercase font-black tracking-widest text-white/20 flex items-center gap-1">
                            <ShieldAlert size={10} className="shrink-0" /> BIAS (4H)
                        </p>
                        <div className="flex items-center gap-1.5 min-w-0">
                            <div className={`w-2 h-2 rounded-full shrink-0 ${botData?.trend === 'BULL' ? 'bg-success' : 'bg-danger'}`} />
                            <span className={`text-[9px] min-[380px]:text-[10px] font-black uppercase truncate ${botData?.trend === 'BULL' ? 'text-success' : 'text-danger'}`}>
                                {botData?.trend === 'BULL' ? 'ALCISTA' : 'BAJISTA'}
                            </span>
                        </div>
                    </div>

                    <div className="p-2 sm:p-4 rounded-xl bg-white/5 border border-white/5 space-y-1 min-w-0 overflow-hidden">
                         <p className="text-[7px] min-[380px]:text-[8px] sm:text-[9px] uppercase font-black tracking-widest text-white/20 flex items-center gap-1">
                            <Activity size={10} className="shrink-0" /> STATUS
                        </p>
                        <p className={`text-[9px] min-[380px]:text-[10px] sm:text-[11px] font-black uppercase truncate ${botData?.status?.includes("BOS") || botData?.status?.includes("OTE") ? "text-brand-light" : "text-white/40"}`}>
                            {displayStatus}
                        </p>
                    </div>
                </div>

                {/* SETTINGS TRIGGER BUTTON (Visible only for Owner) */}
                {isOwner && !isAsian && !isYane && (
                    <div className="px-4 pb-4">
                        <button
                            onClick={() => setShowSettings(!showSettings)}
                            className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all shadow-md group"
                        >
                            <span className="flex items-center gap-2">
                                <Settings2 size={14} className="group-hover:rotate-45 transition-transform duration-300 text-brand-light" />
                                {showSettings ? "Ocultar Ajustes" : "⚙️ CONFIGURACIÓN DE PARÁMETROS"}
                            </span>
                            <ChevronDown size={14} className={`text-white/40 transition-transform duration-300 ${showSettings ? 'rotate-180' : ''}`} />
                        </button>
                    </div>
                )}

                {/* SETTINGS DROPDOWN PANEL */}
                <AnimatePresence>
                    {showSettings && isOwner && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="px-4 pb-4 overflow-hidden"
                        >
                            <div className="p-4 rounded-xl bg-black/60 border border-white/5 space-y-4 shadow-inner">
                                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                                    <span className="text-[10px] font-black uppercase tracking-wider text-brand-light">
                                        {isOwner ? "🎛️ PANEL MASTER ADMINISTRADOR" : "🎛️ CONFIGURACIÓN DE ALGORITMO (DEMO)"}
                                    </span>
                                    {isOwner && !isAsian && !isYane && (
                                        <span className="text-[8px] font-black uppercase text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
                                            Raquel Sak.
                                        </span>
                                    )}
                                </div>

                                {/* FORMULARIO */}
                                <div className="space-y-3">
                                    {/* SECCIÓN CAPADA / BÁSICA - Visible para ambos (Owner y Demo) */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1">
                                            <label className="text-[8px] font-black uppercase text-white/40 tracking-wider">
                                                LOTE SNIPER BASE
                                            </label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                min="0.01"
                                                className="w-full bg-white/5 border border-white/10 text-white text-xs font-bold font-mono px-2 py-1.5 rounded focus:outline-none focus:border-brand-light"
                                                value={localSettings.lote_manual}
                                                onChange={(e) => setLocalSettings({ ...localSettings, lote_manual: parseFloat(e.target.value) || 0.01 })}
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[8px] font-black uppercase text-white/40 tracking-wider">
                                                MAX RE-ENTRADAS
                                            </label>
                                            <select
                                                className="w-full bg-white/5 border border-white/10 text-white text-xs font-bold px-2 py-1.5 rounded focus:outline-none focus:border-brand-light"
                                                value={localSettings.max_reentries}
                                                onChange={(e) => setLocalSettings({ ...localSettings, max_reentries: parseInt(e.target.value) || 1 })}
                                            >
                                                {[1, 2, 3].map((num) => (
                                                    <option key={num} value={num} className="bg-black text-white">
                                                        {num} niveles
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    {/* SI ES SAKURA / OWNER, RENDERIZAR CONFIGURACIÓN AVANZADA COMPLETA */}
                                    {isOwner && !isAsian && !isYane && (
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 border border-white/5">
                                                <div>
                                                    <p className="text-[9px] font-black uppercase text-white/80">OPERATIVA EN CASCADA</p>
                                                    <p className="text-[7px] text-white/40">Permitir re-entradas automáticas</p>
                                                </div>
                                                <button
                                                    onClick={() => setLocalSettings({ ...localSettings, casOn: !localSettings.casOn })}
                                                    className={`px-3 py-1.5 rounded text-[8px] font-black uppercase border transition-all ${
                                                        localSettings.casOn 
                                                        ? 'bg-success/20 border-success text-success' 
                                                        : 'bg-white/5 border-white/10 text-white/40'
                                                    }`}
                                                >
                                                    {localSettings.casOn ? "ACTIVADO" : "DESACTIVADO"}
                                                </button>
                                            </div>
                                            
                                            <div className="flex flex-col gap-2 p-2.5 rounded-lg bg-orange-500/10 border border-orange-500/20">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-1.5">
                                                        <ShieldAlert size={12} className="text-orange-400" />
                                                        <div>
                                                            <p className="text-[9px] font-black uppercase text-orange-400">STOP LOSS POR EQUIDAD</p>
                                                            <p className="text-[7px] text-orange-400/60">Cierra TODO si el drawdown supera el %</p>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => setLocalSettings({ ...localSettings, usar_sl_equidad: !localSettings.usar_sl_equidad })}
                                                        className={`px-3 py-1.5 rounded text-[8px] font-black uppercase border transition-all ${
                                                            localSettings.usar_sl_equidad 
                                                            ? 'bg-orange-500/20 border-orange-500 text-orange-400' 
                                                            : 'bg-white/5 border-white/10 text-white/40'
                                                        }`}
                                                    >
                                                        {localSettings.usar_sl_equidad ? "ACTIVADO" : "DESACTIVADO"}
                                                    </button>
                                                </div>
                                                {localSettings.usar_sl_equidad && (
                                                    <div className="flex items-center gap-3 pt-2 border-t border-orange-500/10">
                                                        <span className="text-[8px] font-bold text-orange-400/80 uppercase">Drawdown Máx (%)</span>
                                                        <input
                                                            type="number"
                                                            step="0.5"
                                                            min="1"
                                                            max="99"
                                                            className="flex-1 bg-black/40 border border-orange-500/30 text-orange-400 text-xs font-bold font-mono px-2 py-1 rounded focus:outline-none focus:border-orange-500"
                                                            value={localSettings.dd_max}
                                                            onChange={(e) => setLocalSettings({ ...localSettings, dd_max: parseFloat(e.target.value) || 20 })}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        
                                        <div className="space-y-3 pt-3 border-t border-white/5">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[8px] font-black uppercase text-amber-400 tracking-widest flex items-center gap-1.5">
                                                    ⚡ PARÁMETROS REALES MAIKO PRO GOLD FIX
                                                </span>
                                            </div>

                                            {/* TOMA DE BENEFICIOS EN DÓLARES */}
                                            <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 space-y-2">
                                                <span className="text-[7px] font-black uppercase tracking-wider text-emerald-400 block">
                                                    💵 OBJETIVOS DE BENEFICIO EN DÓLARES ($)
                                                </span>
                                                <div className="grid grid-cols-3 gap-2">
                                                    <div className="space-y-1">
                                                        <label className="text-[7px] font-bold uppercase text-white/40">CESTA FLUSH ($)</label>
                                                        <input
                                                            type="number"
                                                            step="0.5"
                                                            className="w-full bg-white/5 border border-white/10 text-white text-[10px] font-bold font-mono px-2 py-1 rounded"
                                                            value={localSettings.profit_flush || 5.0}
                                                            onChange={(e) => setLocalSettings({ ...localSettings, profit_flush: parseFloat(e.target.value) || 5.0 })}
                                                        />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <label className="text-[7px] font-bold uppercase text-white/40">COSECHA SOS ($)</label>
                                                        <input
                                                            type="number"
                                                            step="0.05"
                                                            className="w-full bg-white/5 border border-white/10 text-white text-[10px] font-bold font-mono px-2 py-1 rounded"
                                                            value={localSettings.profit_cosecha || 0.75}
                                                            onChange={(e) => setLocalSettings({ ...localSettings, profit_cosecha: parseFloat(e.target.value) || 0.75 })}
                                                        />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <label className="text-[7px] font-bold uppercase text-white/40">BREAK EVEN ($)</label>
                                                        <input
                                                            type="number"
                                                            step="0.05"
                                                            className="w-full bg-white/5 border border-white/10 text-white text-[10px] font-bold font-mono px-2 py-1 rounded"
                                                            value={localSettings.profit_be || 0.50}
                                                            onChange={(e) => setLocalSettings({ ...localSettings, profit_be: parseFloat(e.target.value) || 0.50 })}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* DISTANCIA SOS Y HORARIO */}
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="space-y-1 p-2 rounded-lg bg-white/5 border border-white/5">
                                                    <label className="text-[7px] font-bold uppercase text-white/40">DISTANCIA REFUERZO SOS</label>
                                                    <div className="flex items-center gap-1.5">
                                                        <input
                                                            type="number"
                                                            step="5"
                                                            className="w-full bg-white/5 border border-white/10 text-white text-[10px] font-bold font-mono px-2 py-1 rounded"
                                                            value={localSettings.distancia_sos || 30.0}
                                                            onChange={(e) => setLocalSettings({ ...localSettings, distancia_sos: parseFloat(e.target.value) || 30.0 })}
                                                        />
                                                        <span className="text-[8px] font-bold text-white/30">pips</span>
                                                    </div>
                                                </div>
                                                <div className="space-y-1 p-2 rounded-lg bg-white/5 border border-white/5">
                                                    <label className="text-[7px] font-bold uppercase text-white/40">HORA CIERRE VIERNES</label>
                                                    <div className="flex items-center gap-1.5">
                                                        <input
                                                            type="number"
                                                            min="12"
                                                            max="23"
                                                            className="w-full bg-white/5 border border-white/10 text-white text-[10px] font-bold font-mono px-2 py-1 rounded"
                                                            value={localSettings.hora_cierre_viernes || 21}
                                                            onChange={(e) => setLocalSettings({ ...localSettings, hora_cierre_viernes: parseInt(e.target.value) || 21 })}
                                                        />
                                                        <span className="text-[8px] font-bold text-white/30">:00h</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* FILTROS QUIRÚRGICOS NOTICIAS (INDICADORES) */}
                                            <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 space-y-1.5">
                                                <span className="text-[7px] font-black uppercase tracking-wider text-purple-300 block">
                                                    🛡️ FILTROS QUIRÚRGICOS DE ALTA VOLATILIDAD (ACTIVOS)
                                                </span>
                                                <div className="text-[8px] font-mono text-white/70 space-y-1">
                                                    <div className="flex justify-between"><span>• Miércoles Noticias:</span><span className="text-emerald-400 font-bold">12:00 - 14:00 (Bloqueado)</span></div>
                                                    <div className="flex justify-between"><span>• Jueves Madrugada:</span><span className="text-emerald-400 font-bold">01:00 - 07:00 (Bloqueado)</span></div>
                                                    <div className="flex justify-between"><span>• Viernes Noticias/NFP:</span><span className="text-emerald-400 font-bold">13:00 - 14:00 (Bloqueado)</span></div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                                                <span className="text-[8px] font-bold uppercase text-white/60">MOSTRAR NARRATIVA INSTITUCIONAL</span>
                                                <button
                                                    onClick={() => setLocalSettings({ ...localSettings, insights_on: !localSettings.insights_on })}
                                                    className={`px-2 py-1 rounded text-[7px] font-black uppercase transition-all ${
                                                        localSettings.insights_on 
                                                        ? 'bg-purple-500/20 border border-purple-500 text-purple-300' 
                                                        : 'bg-white/5 border border-white/10 text-white/40'
                                                    }`}
                                                >
                                                    {localSettings.insights_on ? "SÍ" : "NO"}
                                                </button>
                                            </div>
                                        </div>
                                        </div>
                                    )}

                                    {/* BANNER COMERCIAL ENCRIPCIÓN PARA CLIENTES NORMALES EN DEMO */}
                                    {!isOwner && (
                                        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 flex gap-2 items-start mt-2">
                                            <Lock size={14} className="text-amber-400 shrink-0 mt-0.5" />
                                            <p className="text-[8px] font-bold text-amber-300/90 leading-normal text-left">
                                                🔑 <strong>PROTECCIÓN COGNITIVA ACTIVA:</strong> Los parámetros avanzados del algoritmo institucional (Take Profit, Stop Loss, Break-Even dinámico y timeframes cruzados del núcleo Maiko Engine) se encuentran encriptados bajo caja negra para proteger la estrategia exclusiva de Maiko.
                                            </p>
                                        </div>
                                    )}

                                    {/* BOTONES DE ACCIÓN */}
                                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
                                        <button
                                            onClick={handleResetToSafeConfig}
                                            disabled={loading !== null}
                                            className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-[9px] font-black uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 hover:text-white transition-all disabled:opacity-50"
                                        >
                                            <RotateCcw size={10} />
                                            REINICIAR CONFIG. SEGURA
                                        </button>
                                        <button
                                            onClick={handleApplySettings}
                                            disabled={loading !== null}
                                            className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-[9px] font-black uppercase tracking-wider bg-brand hover:bg-brand-light text-white shadow-[0_0_10px_rgba(36,206,203,0.3)] transition-all disabled:opacity-50"
                                        >
                                            <Save size={10} />
                                            {loading === "APPLY" ? "GUARDANDO..." : "GUARDAR Y APLICAR"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>



                {/* EMERGENCY STOP & CLOSE */}
                <div className="p-2.5 sm:p-5 bg-black/60 border-t border-white/5 space-y-2">
                    {/* BOTONES ESPECÍFICOS DEL HUD DE CADA BOT */}
                    {isAsian && (
                        <div className="space-y-2 mb-2">
                            <div className="text-[8px] font-black uppercase tracking-widest text-cyan-400">🌙 CONTROLES MAIKO PRO ASIAN v1</div>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => sendAction("MODO_DIA_ON")}
                                    className="py-2 px-2 rounded-lg text-[9px] font-black uppercase bg-cyan-500/15 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 transition-all"
                                >
                                    ☀️ MODO DÍA: ON
                                </button>
                                <button
                                    onClick={() => sendAction("MODO_DIA_OFF")}
                                    className="py-2 px-2 rounded-lg text-[9px] font-black uppercase bg-white/5 hover:bg-white/10 border border-white/15 text-slate-300 transition-all"
                                >
                                    🌙 SOLO ASIA (2–10h)
                                </button>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <button
                                    onClick={() => sendAction("LOT_DOWN")}
                                    className="py-2 px-2 rounded-lg text-[9px] font-black uppercase bg-white/5 hover:bg-white/10 border border-cyan-500/30 text-cyan-300 transition-all"
                                >
                                    - 0.01 LOTE
                                </button>
                                <button
                                    onClick={() => sendAction("LOT_UP")}
                                    className="py-2 px-2 rounded-lg text-[9px] font-black uppercase bg-white/5 hover:bg-white/10 border border-cyan-500/30 text-cyan-300 transition-all"
                                >
                                    + 0.01 LOTE
                                </button>
                                <button
                                    onClick={() => {
                                        if (confirm("¿Restaurar Lote y Modo Día a los valores de origen?")) sendAction("RESET_ORIGEN");
                                    }}
                                    className="py-2 px-2 rounded-lg text-[9px] font-black uppercase bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 transition-all"
                                >
                                    ↺ RESET
                                </button>
                            </div>
                        </div>
                    )}

                    {isYane && (
                        <div className="space-y-2 mb-2">
                            <div className="text-[8px] font-black uppercase tracking-widest text-amber-400">⚡ CONTROLES MAIKO PRO GOLD YANE v11.35</div>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => sendAction("TOGGLE_BUY")}
                                    className="py-2 px-2 rounded-lg text-[9px] font-black uppercase bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 transition-all"
                                >
                                    📈 COMPRAS ON/OFF
                                </button>
                                <button
                                    onClick={() => sendAction("TOGGLE_SELL")}
                                    className="py-2 px-2 rounded-lg text-[9px] font-black uppercase bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 transition-all"
                                >
                                    📉 VENTAS ON/OFF
                                </button>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <button
                                    onClick={() => sendAction("TOGGLE_BE")}
                                    className="py-2 px-1.5 rounded-lg text-[8px] sm:text-[9px] font-black uppercase bg-blue-500/15 hover:bg-blue-500/30 border border-blue-500/40 text-blue-300 transition-all"
                                >
                                    🛡️ BE
                                </button>
                                <button
                                    onClick={() => sendAction("TOGGLE_TS")}
                                    className="py-2 px-1.5 rounded-lg text-[8px] sm:text-[9px] font-black uppercase bg-blue-500/15 hover:bg-blue-500/30 border border-blue-500/40 text-blue-300 transition-all"
                                >
                                    🎯 TRAILING
                                </button>
                                <button
                                    onClick={() => sendAction("TOGGLE_CRUCERO")}
                                    className="py-2 px-1.5 rounded-lg text-[8px] sm:text-[9px] font-black uppercase bg-teal-500/15 hover:bg-teal-500/30 border border-teal-500/40 text-teal-300 transition-all"
                                >
                                    🚀 CRUCERO
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-2 w-full min-w-0">
                        <button 
                            className="w-full min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 py-3 sm:py-4 px-1.5 sm:px-2 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-tight sm:tracking-wider bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white transition-all text-center"
                            onClick={async () => {
                                if(confirm("✅ ¿ESTÁS SEGURO? Se cerrarán las operaciones y se APAGARÁ el bot para que no abra más.")) {
                                    await sendAction("CLOSE_ALL");
                                    await sendAction("ARM_BOT", "FALSE");
                                }
                            }}
                        >
                            <Coins size={12} className="shrink-0" />
                            <span className="truncate">COBRAR Y APAGAR</span>
                        </button>
                        
                        <button 
                            className="w-full min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 py-3 sm:py-4 px-1.5 sm:px-2 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-tight sm:tracking-wider bg-red-600/20 text-red-500 border border-red-500/30 hover:bg-red-600 hover:text-white transition-all group text-center"
                            onClick={() => {
                                if(confirm("🚨 ¿ESTÁS SEGURO? Se cerrarán TODAS las posiciones inmediatamente.")) {
                                    sendAction("CLOSE_ALL");
                                }
                            }}
                        >
                            <ShieldAlert size={12} className="group-hover:animate-bounce shrink-0" />
                            <span className="truncate">STOP ALL</span>
                        </button>
                    </div>

                    {/* ESTADO DINÁMICO DEL BOT / BOTÓN DE ACCIÓN */}
                    {(botData?.status?.toUpperCase()?.includes("APAGADO") || botData?.armed === false) ? (
                        <button 
                            className="w-full min-w-0 flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500 hover:text-black transition-all animate-pulse"
                            onClick={() => {
                                if(confirm("▶️ ¿ESTÁS SEGURO? El bot se ENCENDERÁ y volverá a operar automáticamente.")) {
                                    sendAction("ARM_BOT", "TRUE");
                                }
                            }}
                        >
                            <Target size={12} className="shrink-0" />
                            <span>▶️ REANUDAR / ENCENDER BOT (PLAY)</span>
                        </button>
                    ) : (
                        <div className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                                </span>
                                <span className="text-[10px] font-black uppercase tracking-wider">
                                    BOT ACTIVO Y EN EJECUCIÓN (ENCENDIDO)
                                </span>
                            </div>
                            <button
                                onClick={() => {
                                    if(confirm("¿Deseas reenviar la señal de sincronización para asegurar que el bot siga armado?")) {
                                        sendAction("ARM_BOT", "TRUE");
                                    }
                                }}
                                className="text-[9px] font-bold underline text-emerald-400/70 hover:text-emerald-300 transition-colors"
                            >
                                Sincronizar
                            </button>
                        </div>
                    )}
                    
                    {statusMsg && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-3 p-2 text-center bg-brand/10 rounded-lg border border-brand/20"
                        >
                            <p className="text-[8px] font-black text-brand-light uppercase tracking-widest">{statusMsg}</p>
                        </motion.div>
                    )}
                </div>

                {/* FOOTER STATS */}
                <div className="px-4 py-4 bg-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Coins size={14} className="text-white/20" />
                        <div>
                            <p className="text-[7px] sm:text-[8px] uppercase font-black text-white/20 tracking-widest">MT5 BALANCE</p>
                            <p className="text-xs sm:text-sm font-black text-white/80">{formatCurrency(botData?.balance || 0)}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-[7px] sm:text-[8px] uppercase font-black text-white/20 tracking-widest">LAST PULSE</p>
                        <p className="text-[9px] sm:text-[10px] font-bold text-white/40 font-mono italic">
                            {(!mounted || !botData?.lastUpdate) ? 'SYSTEM SYNCING' : new Date(botData.lastUpdate).toLocaleTimeString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
