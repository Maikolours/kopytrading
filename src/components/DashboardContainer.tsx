"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardContent, CardTitle, CardFooter } from "./ui/Card";
import { Button } from "./ui/Button";
import { BotRemoteControl } from "./BotRemoteControl";
import { SyncStatus } from "./SyncStatus";
import { CleanupButton } from "./CleanupButton";
import { Countdown } from "./ui/Countdown";
import { PasswordChangeForm } from "./PasswordChangeForm";
import { BotCard } from "./BotCard";
import { PerformanceSection } from "./PerformanceSection";
import { useSession } from "next-auth/react";
import { ErrorBoundary } from "./ErrorBoundary";

interface DashboardContainerProps {
    purchases: any[];
}

export function DashboardContainer({ purchases }: DashboardContainerProps) {
    const { data: session } = useSession();
    const router = useRouter();
    const isOwner = session?.user?.email === "viajaconsakura@gmail.com" || session?.user?.email === "viajaconsakura";
    const [deletedBotIds, setDeletedBotIds] = useState<string[]>([]);
    const [deletingBotId, setDeletingBotId] = useState<string | null>(null);
    // Helper para colores de bot (Interiorizado para evitar errores de Client Component)
    const getBotTheme = (name: string = "") => {
        const n = name.toUpperCase();
        if (n.includes("DEMO"))
            return {
                border: 'border-purple-500/50',
                accent: 'text-purple-400',
                glow: 'bg-purple-900/50',
                gradient: 'from-purple-900/40 via-purple-900/10 to-black',
                badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
                label: 'MAIKO DEMO 🚀'
            };
        if (n.includes("ORO") || n.includes("XAUUSD") || n.includes("AMETRA") || n.includes("EVOLUTION") || n.includes("GOLD"))
            return {
                border: 'border-amber-500/50',
                accent: 'text-amber-400',
                glow: 'bg-amber-500/20',
                gradient: 'from-amber-500/20 to-transparent',
                badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
                label: 'MAIKO SNIPER PRO ✨'
            };
        if (n.includes("BTC") || n.includes("BITCOIN") || n.includes("WEEKEND"))
            return {
                border: 'border-purple-500/50',
                accent: 'text-purple-400',
                glow: 'bg-purple-500/20',
                gradient: 'from-brand/20 to-transparent',
                badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
                label: 'MAIKO BTC WEEKEND'
            };
        if (n.includes("YEN") || n.includes("JPY") || n.includes("CENT") || n.includes("PRO CENT"))
            return {
                border: 'border-cyan-500/50',
                accent: 'text-cyan-400',
                glow: 'bg-cyan-500/20',
                gradient: 'from-cyan-600/40 via-cyan-900/20 to-black',
                badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
                label: 'MAIKO SNIPER PRO CENT'
            };
        return {
            border: 'border-brand/50',
            accent: 'text-brand-light',
            glow: 'bg-brand/20',
            gradient: 'from-brand/30 via-brand-dark/20 to-black',
            badge: 'bg-brand/20 text-brand-light border-brand/30',
            label: 'MAIKO SNIPER PRO'
        };
    };

    // Memoizar la agrupación por categoría
    const categoryGroups = useMemo(() => {
        const groups: Record<string, any[]> = {
            "🤖 MIS BOTS": purchases.filter(p => !deletedBotIds.includes(p.id))
        };
        return groups;
    }, [purchases, deletedBotIds]);

    const categories = useMemo(() => [...Object.keys(categoryGroups), "📅 CALENDARIO", "⚙️ AJUSTES"], [categoryGroups]);
    const [activeCategory, setActiveCategory] = useState(categories[0] || "");
    const [calendarPurchaseId, setCalendarPurchaseId] = useState<string>("");
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [selectedBotIndices, setSelectedBotIndices] = useState<Record<string, number>>({});

    // Cargar valores guardados en sessionStorage al montar para evitar reseteos por router.refresh()
    useEffect(() => {
        if (typeof window !== "undefined") {
            const savedCat = sessionStorage.getItem("dashboard_active_category");
            if (savedCat && categories.includes(savedCat)) {
                setActiveCategory(savedCat);
            }
            const savedPurchaseId = sessionStorage.getItem("dashboard_selected_purchase_id");
            if (savedPurchaseId) {
                setSelectedPurchaseId(savedPurchaseId);
            }
        }
    }, [categories]);

    const handleCopy = (id: string) => {
        navigator.clipboard.writeText(id);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    // Estado para controlar qué bot específico está seleccionado para visualización completa
    const [selectedPurchaseId, setSelectedPurchaseId] = useState<string | null>(null);

    // Estado para bots ocultados manualmente y filtro de licencias
    const [hiddenBotIds, setHiddenBotIds] = useState<string[]>([]);
    const [botFilter, setBotFilter] = useState<"active" | "inactive" | "all">("active");

    useEffect(() => {
        if (typeof window !== "undefined") {
            try {
                const stored = localStorage.getItem("kopytrading_hidden_bots");
                if (stored) {
                    setHiddenBotIds(JSON.parse(stored));
                }
            } catch (e) {}
        }
    }, []);

    const toggleHideBot = (id: string, e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setHiddenBotIds(prev => {
            const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
            if (typeof window !== "undefined") {
                try {
                    localStorage.setItem("kopytrading_hidden_bots", JSON.stringify(next));
                } catch (err) {}
            }
            return next;
        });
    };

    const handleDeleteBot = async (id: string, botName: string, e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        if (deletingBotId) return;
        const ok = window.confirm(`¿Seguro que quieres ELIMINAR permanentemente "${botName}" de tu panel?\n\nSe borrará esta licencia y sus datos de prueba.`);
        if (!ok) return;
        setDeletingBotId(id);
        try {
            const res = await fetch("/api/dashboard/delete-license", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ purchaseId: id })
            });
            const data = await res.json();
            if (!res.ok) {
                alert(data.error || "No se pudo eliminar la licencia");
                return;
            }
            setDeletedBotIds(prev => [...prev, id]);
            if (selectedPurchaseId === id) setSelectedPurchaseId(null);
            router.refresh();
        } catch {
            alert("Error de conexión al eliminar la licencia");
        } finally {
            setDeletingBotId(null);
        }
    };

    const handleCategoryChange = (cat: string) => {
        setActiveCategory(cat);
        setSelectedPurchaseId(null);
        if (typeof window !== "undefined") {
            sessionStorage.setItem("dashboard_active_category", cat);
            sessionStorage.removeItem("dashboard_selected_purchase_id");
        }
    };

    // Memoizar la agrupación de bots individuales por ID de compra en lugar de agruparlos de forma agresiva
    const botsByBaseName = useMemo(() => {
        const groups: Record<string, any[]> = {};
        const currentCategoryPurchases = categoryGroups[activeCategory] || [];
        currentCategoryPurchases.forEach(p => {
            // Usamos el ID de la compra como clave para garantizar que cada una sea su propia tarjeta independiente
            const groupKey = p.id;
            groups[groupKey] = [p];
        });
        return groups;
    }, [categoryGroups, activeCategory]);

    const activeCategoryPurchases = useMemo(() => {
        const raw = categoryGroups[activeCategory] || [];
        return [...raw].sort((a, b) => {
            const nameA = a.botProduct?.name?.toUpperCase() || "";
            const nameB = b.botProduct?.name?.toUpperCase() || "";
            const getPriority = (name: string) => {
                if (name.includes("DEMO")) return 1;
                if (name.includes("REAL")) return 2;
                if (name.includes("CENT")) return 3;
                return 4;
            };
            return getPriority(nameA) - getPriority(nameB);
        });
    }, [categoryGroups, activeCategory]);

    // Separar licencias activas (ONLINE ahora mismo) de inactivas (OFFLINE / expiradas / ocultas)
    const { activePurchases, inactivePurchases } = useMemo(() => {
        const raw = activeCategoryPurchases;
        const active: any[] = [];
        const inactive: any[] = [];

        raw.forEach(p => {
            const isManuallyHidden = hiddenBotIds.includes(p.id);
            const isOnline = !!p.lastSync && (Math.abs(Date.now() - new Date(p.lastSync).getTime()) < 300000);
            const isExpired = p.expiresAt && new Date(p.expiresAt).getTime() < Date.now();

            if (isManuallyHidden || !isOnline || isExpired) {
                inactive.push(p);
            } else {
                active.push(p);
            }
        });

        // Si el usuario es nuevo y nunca ha sincronizado ningún bot todavía,
        // mostramos sus licencias no expiradas ni ocultas para que pueda descargar/configurar su bot.
        const anyEverSynced = raw.some(p => !!p.lastSync);
        if (active.length === 0 && !anyEverSynced && inactive.length > 0) {
            const freshVisible = inactive.filter(p => !hiddenBotIds.includes(p.id) && !(p.expiresAt && new Date(p.expiresAt).getTime() < Date.now()));
            if (freshVisible.length > 0) {
                return { activePurchases: freshVisible, inactivePurchases: inactive.filter(p => !freshVisible.includes(p)) };
            }
        }

        return { activePurchases: active, inactivePurchases: inactive };
    }, [activeCategoryPurchases, hiddenBotIds]);

    const displayedPurchases = useMemo(() => {
        if (inactivePurchases.length === 0) return activeCategoryPurchases;
        if (botFilter === "active") return activePurchases;
        if (botFilter === "inactive") return inactivePurchases;
        return activeCategoryPurchases;
    }, [botFilter, activePurchases, inactivePurchases, activeCategoryPurchases]);

    return (
        <div className="flex flex-col gap-4 w-full max-w-full overflow-hidden">
            {/* Top Navigation Tabs - Better for Centering */}
            <div className="w-full max-w-full overflow-x-auto no-scrollbar py-1">
                <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 pb-2 border-b border-white/5 min-w-0 max-w-full">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => handleCategoryChange(cat)}
                            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-left transition-all whitespace-nowrap font-black uppercase tracking-tighter text-[9px] sm:text-[10px] border ${
                                activeCategory === cat 
                                ? 'bg-brand/20 border-brand-light text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                                : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Contenido Principal: Centrado y Optimizado */}
            <div className="flex-1 min-w-0 max-w-4xl mx-auto w-full">
                {activeCategory !== "📅 CALENDARIO" && activeCategory !== "⚙️ AJUSTES" && (
                    <ErrorBoundary fallbackTitle="Error en Selector de Bots">
                        {selectedPurchaseId === null ? (
                            /* ================= CATÁLOGO DE MINI-TARJETAS (VISTA PRINCIPAL) ================= */
                            <div className="space-y-4">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
                                    <div className="text-center sm:text-left">
                                        <h3 className="text-lg sm:text-xl font-black text-white tracking-tighter uppercase italic">
                                            🖥️ Panel de Control de Algoritmos
                                        </h3>
                                        <p className="text-[11px] text-gray-400 mt-0.5">
                                            Selecciona un bot para abrir su dashboard exclusivo de operaciones en vivo y telemetría.
                                        </p>
                                    </div>

                                    {inactivePurchases.length > 0 && (
                                        <div className="flex items-center justify-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10 self-center sm:self-auto shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => setBotFilter("active")}
                                                className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${
                                                    botFilter === "active"
                                                        ? "bg-brand/30 text-white border border-brand-light/50 shadow-sm"
                                                        : "text-white/40 hover:text-white"
                                                }`}
                                            >
                                                Activas ({activePurchases.length})
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setBotFilter("inactive")}
                                                className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${
                                                    botFilter === "inactive"
                                                        ? "bg-brand/30 text-white border border-brand-light/50 shadow-sm"
                                                        : "text-white/40 hover:text-white"
                                                }`}
                                            >
                                                Inactivas ({inactivePurchases.length})
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setBotFilter("all")}
                                                className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${
                                                    botFilter === "all"
                                                        ? "bg-brand/30 text-white border border-brand-light/50 shadow-sm"
                                                        : "text-white/40 hover:text-white"
                                                }`}
                                            >
                                                Todas ({activeCategoryPurchases.length})
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {displayedPurchases.length === 0 ? (
                                    <div className="glass-card border border-dashed border-white/20 p-8 text-center rounded-2xl">
                                        <p className="text-sm text-text-muted">No hay bots en esta sección.</p>
                                        <button
                                            type="button"
                                            onClick={() => setBotFilter("all")}
                                            className="mt-2 text-xs text-brand-light hover:underline font-bold"
                                        >
                                            Ver todos los bots
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                                        {displayedPurchases.map((p: any) => {
                                            const botProduct = p.botProduct || { name: "Bot Desconocido", instrument: "UNKNOWN" };
                                            const botTheme = getBotTheme(botProduct.name);
                                            const isOnline = p.lastSync && (Math.abs(Date.now() - new Date(p.lastSync).getTime()) < 300000);
                                            
                                            const isCent = botProduct.name.toUpperCase().includes("CENT");
                                            const currency = isCent ? "USC" : "$";
                                            
                                            const activeAcc = p.activePositions?.[0];
                                            const hasRealSync = (p.activePositions || []).some((pos: any) => pos.isReal);
                                            const accountTypeLabel = hasRealSync ? (isCent ? "REAL (CENT)" : "REAL (USD)") : "DEMO";
                                            const accountTypeColor = hasRealSync ? "bg-success/20 text-success border-success/40" : "bg-orange-500/20 text-orange-400 border-orange-500/40";

                                            // Cálculo de Expiración / Demo 7 días
                                            const now = new Date();
                                            const expiresAt = p.expiresAt ? new Date(p.expiresAt) : null;
                                            let daysRemaining = null;
                                            if (expiresAt) {
                                                const diffTime = expiresAt.getTime() - now.getTime();
                                                daysRemaining = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
                                            }

                                            // Cálculo de versión y actualizaciones
                                            const botSettings = p.botSettings?.[0]?.settings;
                                            const parsedSettings = botSettings ? (typeof botSettings === 'string' ? JSON.parse(botSettings) : botSettings) : null;
                                            const runningVersion = parsedSettings?.version;
                                            const latestVersion = botProduct.version || "1.0";
                                            const hasUpdate = runningVersion 
                                                ? (runningVersion !== latestVersion) 
                                                : (p.lastDownloadedVersion ? (p.lastDownloadedVersion !== latestVersion) : false);

                                            const displayBalance = parsedSettings?.balance !== undefined && parsedSettings?.balance !== null 
                                                ? Number(parsedSettings.balance) 
                                                : (p.balance && Number(p.balance) > 0 ? Number(p.balance) : null);
                                            const displayEquity = parsedSettings?.equity !== undefined && parsedSettings?.equity !== null
                                                ? Number(parsedSettings.equity)
                                                : (p.equity && Number(p.equity) > 0 ? Number(p.equity) : null);

                                            const openPositionsList = Array.isArray(p.activePositions) ? p.activePositions : [];
                                            const openCount = openPositionsList.length;
                                            const floatingFromPos = openPositionsList.reduce((acc: number, pos: any) => acc + (Number(pos.profit) || 0), 0);
                                            const displayFloating = openCount > 0 ? Number(floatingFromPos.toFixed(2)) : 0;

                                            const todayTradesList = Array.isArray(p.pastTrades) ? p.pastTrades : [];
                                            const todayProfitFromHistory = todayTradesList.reduce((acc: number, tr: any) => acc + (Number(tr.profit) || 0), 0);
                                            const displayTodayProfit = parsedSettings?.pnl !== undefined && parsedSettings?.pnl !== null && todayTradesList.length === 0
                                                ? Number(parsedSettings.pnl)
                                                : todayProfitFromHistory;


                                            const isManuallyHidden = hiddenBotIds.includes(p.id);

                                            return (
                                                <div 
                                                    key={p.id}
                                                    className={`group relative overflow-hidden rounded-[1.5rem] border ${hasUpdate ? 'border-amber-500/50 shadow-[0_0_25px_rgba(245,158,11,0.1)]' : botTheme.border} bg-surface/40 backdrop-blur-2xl p-5 transition-all duration-500 hover:scale-[1.01] hover:border-brand-light/50 hover:shadow-[0_15px_35px_rgba(168,85,247,0.15)] flex flex-col justify-between min-h-[272px]`}
                                                >
                                                    {/* Glow de fondo decorativo */}
                                                    <div className={`absolute top-0 right-0 w-32 h-32 ${hasUpdate ? 'bg-amber-500/20' : botTheme.glow} blur-[50px] -mr-10 -mt-10 rounded-full transition-all duration-700 opacity-30 group-hover:opacity-60`} />
                                                    
                                                    {/* Header de la Mini-Tarjeta */}
                                                    <div className="space-y-2 relative z-10">
                                                        <div className="flex items-center justify-between">
                                                            <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black border ${accountTypeColor} tracking-widest uppercase`}>
                                                                {accountTypeLabel}
                                                            </span>
                                                            <div className="flex items-center gap-1.5">
                                                                {hasUpdate && (
                                                                    <span className="px-2 py-0.5 rounded-lg text-[8px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse uppercase tracking-widest">
                                                                        ACTUALIZAR v{latestVersion} ⚠️
                                                                    </span>
                                                                )}
                                                                <div className="flex items-center gap-1 bg-black/40 px-2 py-0.5 rounded-lg border border-white/5">
                                                                    <div className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-success animate-pulse' : 'bg-white/20'}`} />
                                                                    <span className={`text-[7px] font-black tracking-widest uppercase ${isOnline ? 'text-success' : 'text-white/30'}`}>
                                                                        {isOnline ? 'ONLINE' : 'OFFLINE'}
                                                                    </span>
                                                                </div>
                                                                <button
                                                                    type="button"
                                                                    onClick={(e) => toggleHideBot(p.id, e)}
                                                                    title={isManuallyHidden ? "Restaurar bot a activas" : "Ocultar bot no utilizado"}
                                                                    className="px-1.5 py-0.5 rounded-md text-[7px] font-black tracking-wider uppercase text-white/30 hover:text-white/90 bg-black/40 hover:bg-white/10 border border-white/5 transition-colors"
                                                                >
                                                                    {isManuallyHidden ? "👁️ MOSTRAR" : "✕ OCULTAR"}
                                                                </button>
                                                                {(isOwner || p.amount === 0 || (p.expiresAt && new Date(p.expiresAt).getTime() < Date.now())) && (
                                                                    <button
                                                                        type="button"
                                                                        disabled={deletingBotId === p.id}
                                                                        onClick={(e) => handleDeleteBot(p.id, botProduct.name, e)}
                                                                        title="Eliminar definitivamente de tu panel"
                                                                        className="px-1.5 py-0.5 rounded-md text-[7px] font-black tracking-wider uppercase text-red-400/70 hover:text-red-300 bg-red-950/40 hover:bg-red-900/60 border border-red-500/20 hover:border-red-500/50 transition-colors disabled:opacity-40"
                                                                    >
                                                                        {deletingBotId === p.id ? "..." : "🗑️ ELIMINAR"}
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                        
                                                        <div>
                                                            <h4 className="text-base font-black tracking-tighter text-white uppercase group-hover:text-brand-light transition-colors leading-tight">
                                                                {botProduct.name}
                                                            </h4>
                                                            <p className="text-[9px] font-bold text-white/40 tracking-wider mt-1 uppercase">
                                                                Activo: {botProduct.instrument} • ID: {p.id.substring(0, 8)}...
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {/* Balance, Ganado Hoy, Flotante & Info de Prueba */}
                                                    <div className="pt-2.5 pb-1 space-y-2.5 border-t border-white/5 mt-auto relative z-10">
                                                        <div className="grid grid-cols-3 gap-2">
                                                            <div>
                                                                <p className="text-[7px] font-black uppercase tracking-widest text-white/30">Balance MT5</p>
                                                                <p className="text-sm sm:text-base font-black text-white font-mono leading-none mt-1">
                                                                    {displayBalance !== null ? `${displayBalance.toFixed(2)}${currency}` : <span className="text-[10px] text-white/40 font-normal">--</span>}
                                                                </p>
                                                            </div>
                                                            <div>
                                                                <p className="text-[7px] font-black uppercase tracking-widest text-white/30">Ganado Hoy</p>
                                                                <p className={`text-sm sm:text-base font-black font-mono leading-none mt-1 ${displayTodayProfit > 0 ? 'text-success' : displayTodayProfit < 0 ? 'text-danger' : 'text-white/60'}`}>
                                                                    {displayTodayProfit > 0 ? '+' : ''}{displayTodayProfit.toFixed(2)}{currency}
                                                                </p>
                                                            </div>
                                                            <div className="text-right">
                                                                <p className="text-[7px] font-black uppercase tracking-widest text-white/30">Flotante</p>
                                                                <p className={`text-sm sm:text-base font-black font-mono leading-none mt-1 ${displayFloating > 0 ? 'text-success' : displayFloating < 0 ? 'text-danger' : 'text-white/60'}`}>
                                                                    {displayFloating > 0 ? '+' : ''}{displayFloating.toFixed(2)}{currency}
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center justify-between pt-1">
                                                            {openCount > 0 ? (
                                                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30 animate-pulse">
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                                                    {openCount} {openCount === 1 ? 'OP ABIERTA' : 'OPS ABIERTAS'}
                                                                </span>
                                                            ) : (
                                                                <span className="text-[8px] font-bold uppercase tracking-wider text-white/30">
                                                                    Sin ops abiertas
                                                                </span>
                                                            )}

                                                            {/* Contador de D?as Demo */}
                                                            <div className="text-right">
                                                                {botProduct.name.toUpperCase().includes("DEMO") ? (
                                                                    isOwner ? (
                                                                        <span className="text-[8px] font-black text-brand-light uppercase tracking-widest bg-brand/10 border border-brand/20 px-2 py-0.5 rounded">
                                                                            ADMIN DEMO
                                                                        </span>
                                                                    ) : expiresAt ? (
                                                                        <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${daysRemaining && daysRemaining > 5 ? 'text-orange-400 bg-orange-500/10 border-orange-500/20' : 'text-danger bg-danger/10 border-danger/20'}`}>
                                                                            ? {daysRemaining} D?AS RESTANTES
                                                                        </span>
                                                                    ) : (
                                                                        <span className="text-[8px] font-black text-orange-400 uppercase tracking-widest bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded">
                                                                            ? 30 D?AS DEMO
                                                                        </span>
                                                                    )
                                                                ) : (
                                                                    <span className="text-[8px] font-black text-white/25 uppercase tracking-widest">
                                                                        LICENCIA COMPLETA
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <button
                                                        onClick={() => {
                                                            setSelectedPurchaseId(p.id);
                                                            if (typeof window !== "undefined") {
                                                                sessionStorage.setItem("dashboard_selected_purchase_id", p.id);
                                                            }
                                                        }}
                                                        className="w-full mt-3 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-center text-black bg-white hover:bg-brand-light hover:text-white hover:shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all relative z-10 shrink-0"
                                                    >
                                                        Entrar al Dashboard ⚡
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ) : (
                            /* ================= DASHBOARD EXCLUSIVO DE UN SOLO BOT (NIVEL 2) ================= */
                            <div className="animate-in fade-in duration-500">
                                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                                    <button 
                                        onClick={() => {
                                            setSelectedPurchaseId(null);
                                            if (typeof window !== "undefined") {
                                                sessionStorage.removeItem("dashboard_selected_purchase_id");
                                            }
                                        }}
                                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand-light/50 text-white transition-all shadow-lg"
                                    >
                                        ← Volver al panel de bots
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCalendarPurchaseId(selectedPurchaseId || "");
                                            setActiveCategory("📅 CALENDARIO");
                                            if (typeof window !== "undefined") {
                                                sessionStorage.setItem("dashboard_active_category", "📅 CALENDARIO");
                                            }
                                        }}
                                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest bg-brand/20 border border-brand-light/40 hover:bg-brand/30 text-white transition-all shadow-lg"
                                    >
                                        📅 Ver Calendario de este Bot
                                    </button>
                                </div>

                                {Object.entries(botsByBaseName)
                                    .filter(([id]) => id === selectedPurchaseId)
                                    .map(([id, variants]: [string, any[]]) => (
                                        <BotCard
                                            key={id}
                                            baseName={variants[0]?.botProduct?.name || "BOT"}
                                            variants={variants}
                                            selectedIndex={0}
                                            onSelectVariant={() => {}}
                                            theme={getBotTheme(variants[0]?.botProduct?.name)}
                                            onCopy={handleCopy}
                                            copiedId={copiedId}
                                            isOwner={isOwner}
                                        />
                                    ))}
                            </div>
                        )}
                    </ErrorBoundary>
                )}

                {activeCategory === "📅 CALENDARIO" && (
                    <ErrorBoundary fallbackTitle="Error en Calendario de Operaciones">
                        <PerformanceSection purchases={purchases} purchaseId={calendarPurchaseId} />
                    </ErrorBoundary>
                )}

                {activeCategory === "⚙️ AJUSTES" && (

                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <Card className="glass-card bg-black/90 border-brand/20 shadow-2xl rounded-3xl p-8 border-2">
                            <CardHeader className="px-0 pt-0 pb-6 border-b border-white/5">
                                <CardTitle className="text-3xl font-black text-white tracking-tighter">
                                    ⚙️ AJUSTES DE CUENTA
                                </CardTitle>
                                <p className="text-gray-400 mt-2">
                                    Gestiona tu contraseña y preferencias de acceso.
                                </p>
                            </CardHeader>
                            <CardContent className="px-0 pt-8 space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <h4 className="text-sm font-black uppercase tracking-widest text-brand-light">Seguridad</h4>
                                        <p className="text-sm text-gray-400 leading-relaxed">
                                            Tu contraseña temporal inicial es <span className="text-white font-mono bg-white/10 px-2 py-0.5 rounded">123456</span>. 
                                            Te recomendamos cambiarla si aún no lo has hecho.
                                        </p>
                                        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 italic text-[11px] text-gray-500">
                                            Nota: Cambiar esta contraseña <b>no afecta</b> al funcionamiento de los bots en MT5.
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <PasswordChangeForm />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}
