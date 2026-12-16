import { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardTitle, CardHeader, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { OfferCountdown } from "@/components/OfferCountdown";
import { FoundersLicenseCounter } from "@/components/FoundersLicenseCounter";

export const metadata: Metadata = {
  title: "Maiko Algorithms | Marketplace de Bots de Trading MT5",
  description: "Catálogo oficial de algoritmos cuantitativos para MetaTrader 5: MAIKO PRO GOLD YANE v11.35 (M5) y MAIKO PRO ASIAN v1 (M1) y MAIKO PRO GOLD YANE DEMO v11.35 y MAIKO PRO ASIAN DEMO v1. Alta precisión en gráfico M5.",
  alternates: {
    canonical: "https://www.kopytrading.com/bots",
  },
};

export const dynamic = "force-dynamic";

const GOLD_DEMO_ID = "cmn9hf8yc0000vhbcq9hbxk0j";
const GOLD_REAL_ID = "cmn9hf9440001vhbclffx9no6";

const formatBotName = (name: string, instrument: string, isTitle: boolean = false) => {
    let gradient = 'from-brand-light to-brand';
    
    if (instrument === 'XAUUSD') {
        gradient = 'from-yellow-300 to-amber-500';
    } else if (instrument === 'BTCUSD') {
        gradient = 'from-orange-400 to-orange-600';
    } else if (instrument === 'EURUSD') {
        gradient = 'from-blue-400 to-cyan-500';
    } else if (instrument === 'USDJPY') {
        gradient = 'from-purple-500 to-indigo-500';
    } else if (name.includes('CENT')) {
        gradient = 'from-slate-300 to-slate-400';
    }

    const highlightedName = name.split(' ').map((word, i) => {
        if (['GOLD', 'BTC', 'CENT', 'DEMO', 'EURO', 'YEN', 'GHOST', 'PRECISION', 'NINJA', 'FIX', 'SNIPER'].includes(word)) {
            const wordGradient = word === 'DEMO' ? 'from-purple-400 to-brand' : gradient;
            return <span key={i} className={`text-transparent bg-clip-text bg-gradient-to-r ${wordGradient}`}>{word} </span>;
        }
        return word + ' ';
    });

    return (
        <span className="inline-flex items-center gap-x-2 flex-wrap">
            <span>{highlightedName}</span>
        </span>
    );
};

export default async function BotsPage({ searchParams }: { searchParams: Promise<{ asset?: string }> }) {
    const session = await getServerSession(authOptions);
    const isOwner = session?.user?.email === "viajaconsakura@gmail.com" || session?.user?.email === "viajaconsakura";
    const { asset } = await searchParams;

    const whereClause: any = { isActive: true };
    if (asset) {
        whereClause.instrument = { contains: asset };
    }

    const bots = await prisma.botProduct.findMany({
        where: whereClause,
        orderBy: { createdAt: 'asc' }
    });

    const categories = [
        { id: "", label: "Todos" },
        { id: "XAUUSD", label: "Maiko Gold" },
        { id: "BTCUSD", label: "Maiko BTC" },
    ];

    const getBotAccent = (bot: any) => {
        let image = "";
        const up = (bot.name || "").toUpperCase();
        if (up.includes("BREAKOUT")) {
            image = "/images/maiko-breakout-pro.jpg";
            return { accent: "text-amber-400", badge: "from-amber-500 to-yellow-600", glow: "bg-amber-500/20", image };
        }
        if (up.includes("YANE")) {
            image = "/images/maiko-yane-pro.jpg";
            return { accent: "text-emerald-400", badge: "from-emerald-500 to-teal-600", glow: "bg-emerald-500/20", image };
        }
        if (up.includes("ASIAN")) {
            image = "/images/maiko-asian-pro.jpg";
            return { accent: "text-cyan-300", badge: "from-blue-600 to-cyan-500", glow: "bg-cyan-500/20", image };
        }
        if (bot.instrument === 'BTCUSD') {
            image = "/images/maiko-btc.png";
            return { accent: "text-amber-400", badge: "from-amber-500 to-orange-600", glow: "bg-amber-500/10", image };
        }
        if (bot.name === 'MAIKO UFVG DEMO') {
            image = "/images/maiko-ufvg-demo.png";
            return { accent: "text-purple-400", badge: "from-purple-500 to-violet-600", glow: "bg-purple-600/30", image };
        }
        if (bot.id === GOLD_DEMO_ID) {
            image = "/images/maiko-gold-demo.png";
            return { accent: "text-purple-400", badge: "from-purple-500 to-violet-600", glow: "bg-purple-600/30", image };
        }
        if (bot.instrument === 'EURUSD') {
            image = "/images/maiko-euro.png"; 
            return { accent: "text-blue-400", badge: "from-blue-500 to-cyan-500", glow: "bg-blue-500/10", image };
        }
        if (bot.instrument === 'USDJPY') {
            image = "/images/maiko-yen.png"; 
            return { accent: "text-purple-400", badge: "from-purple-500 to-indigo-500", glow: "bg-purple-500/10", image };
        }
        if (bot.name.includes('CENT')) {
            image = "/images/maiko-cent.png";
            return { accent: "text-slate-400", badge: "from-slate-400 to-slate-500", glow: "bg-slate-400/10", image };
        }
        image = "/images/maiko-gold.png";
        return { accent: "text-brand-light", badge: "from-brand to-brand-light", glow: "bg-brand/10", image };
    };

    return (
        <div className="min-h-screen pt-24 md:pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#050505]">

            {/* Background GFX */}
            <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-brand-light/5 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10 mb-4">
                <Link href="/" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-text-muted hover:text-white transition-all group">
                    <span className="group-hover:-translate-x-1 transition-transform">←</span> Volver al inicio
                </Link>
            </div>

            {/* Header */}
            <div id="bot-catalog" className="max-w-7xl mx-auto mb-8 pb-2 text-center relative">
                <div className="mb-6">
                    {/* Título con font adaptado para móvil */}
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight mb-2 uppercase italic leading-tight py-1 px-2 break-words">
                        Maiko{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-brand tracking-normal pb-1">Algorithms</span>
                    </h1>
                    <p className="text-text-muted text-base max-w-2xl mx-auto font-light tracking-tight opacity-60 italic leading-relaxed">
                        Sistemas de alta frecuencia y precisión institucional para el mercado MT5.
                    </p>
                </div>

                {/* Banner de Actualización / En Revisión */}
            <div className="max-w-7xl mx-auto mb-8 relative z-10">
                <div className="p-6 sm:p-8 rounded-[2rem] border-2 border-amber-500/40 bg-gradient-to-r from-amber-500/10 via-[#0c0904]/90 to-yellow-500/5 backdrop-blur-xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                    <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-3xl shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.3)] animate-pulse">
                        ⚡
                    </div>
                    <div className="flex-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[10px] font-black uppercase tracking-widest mb-2">
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                            <span>PRUEBA ABIERTA · 30 DÍAS GRATIS EN DEMO</span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-tight mb-2">
                            MAIKO ASIAN BREAKOUT PRO &amp; YANE v11.35 — Disponibles en Demo (30 Días)
                        </h2>
                        <p className="text-xs sm:text-sm text-text-muted font-light leading-relaxed max-w-3xl">
                            Prueba gratis durante <strong className="text-emerald-400 font-bold">30 días en cuenta Demo</strong> nuestros dos motores activos en <strong className="text-white">XAUUSD (M5)</strong>: <strong className="text-amber-300">MAIKO ASIAN BREAKOUT PRO</strong> y <strong className="text-emerald-300">MAIKO PRO GOLD YANE v11.35</strong>. <span className="text-slate-400">El resto de algoritmos (como MAIKO PRO ASIAN) y las versiones REAL siguen actualmente en producción y auditoría.</span>
                        </p>
                    </div>
                    <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto">
                        <Link href="/demo-vip">
                            <Button className="w-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-lg shadow-amber-500/25 border-none hover:brightness-110">
                                🎁 Activar Demo 30 Días
                            </Button>
                        </Link>
                        <Link href="/resultados">
                            <Button variant="outline" className="w-full border-amber-500/30 text-amber-300 text-xs font-black uppercase tracking-wider py-3 px-5 rounded-xl hover:bg-amber-500/10">
                                📊 Ver Backtests
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Filtros por categoría */}
                <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
                    {categories.map((cat) => (
                        <Link key={cat.id} href={cat.id ? `/bots?asset=${cat.id}` : "/bots"}>
                            <span className={`px-5 py-2.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase transition-all whitespace-nowrap ${(asset === cat.id || (!asset && cat.id === ""))
                                ? "bg-brand text-white shadow-[0_0_25px_rgba(168,85,247,0.4)] border border-brand-light/50"
                                : "bg-white/[0.03] border border-white/5 text-text-muted hover:text-white hover:border-white/20"
                                }`}>
                                {cat.label}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Grid de bots */}
            <h2 className="sr-only">Nuestros bots de trading</h2>
            {bots.length === 0 ? (
                <div className="text-center py-20 px-4 glass-card border border-dashed border-white/10 rounded-[2rem]">
                    <h3 className="text-2xl font-black text-white mb-4 italic uppercase tracking-tighter opacity-40">No hay terminales disponibles</h3>
                    <p className="text-text-muted mb-8 max-w-md mx-auto">Nuestro equipo está calibrando los servidores para estos activos. Vuelve pronto.</p>
                    <Link href="/bots"><Button variant="outline" className="rounded-xl border-white/10 text-white/40">Ver todos</Button></Link>
                </div>
            ) : (
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {[...bots].sort((a: any, b: any) => {
                        const rank = (x: any) => {
                            const n = (x.name || "").toUpperCase();
                            if (n.includes("YANE") && n.includes("DEMO")) return 1;
                            if (n.includes("ASIAN") && n.includes("DEMO")) return 2;
                            if (n.includes("YANE") && n.includes("REAL")) return 3;
                            if (n.includes("ASIAN") && n.includes("REAL")) return 4;
                            return 10;
                        };
                        return rank(a) - rank(b);
                    }).map((bot: any) => {
                        const colors = getBotAccent(bot);
                        const upperName = (bot.name || "").toUpperCase();
                        const isActiveInDb = bot.status === "ACTIVE";
                        const isLiveDemo = isActiveInDb && upperName.includes("DEMO");
                        const isOfficialReal = isActiveInDb && upperName.includes("REAL");
                        const isUpcoming = !isLiveDemo && !isOfficialReal;
                        const isDemo = isLiveDemo;
                        const isOfficialPromo = isOfficialReal;
                        const isBreakout = upperName.includes("BREAKOUT");
                        const isAsian = upperName.includes("ASIAN") && !isBreakout;

                        const cardBg = isLiveDemo
                            ? (isAsian
                                ? 'bg-gradient-to-b from-cyan-950/80 via-teal-950/45 to-[#081217] border-2 border-cyan-400/70 shadow-[0_0_40px_rgba(6,182,212,0.25)]'
                                : 'bg-gradient-to-b from-emerald-950/80 via-teal-950/45 to-[#081410] border-2 border-emerald-400/70 shadow-[0_0_40px_rgba(16,185,129,0.25)]')
                            : isOfficialReal
                                ? 'bg-gradient-to-b from-amber-900/60 via-[#1f1405] to-[#0c0803] border-2 border-amber-400/80 shadow-[0_0_48px_rgba(245,158,11,0.32)]'
                                : 'bg-white/[0.015] border-white/5 opacity-55 grayscale-[35%] hover:opacity-85 hover:grayscale-0';

                        return (
                             <Card key={bot.id} interactive className={`flex flex-col h-full transition-all duration-700 overflow-hidden group relative rounded-[2rem] border ${cardBg} hover:border-brand-light/60`}>

                                 {/* Status overlay */}
                                 {isUpcoming && (
                                     <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20">
                                         <span className={`border text-[8px] font-black px-3 py-1 rounded-full tracking-[0.15em] uppercase whitespace-nowrap ${isOfficialPromo ? 'bg-brand/20 border-brand/50 text-brand-light shadow-[0_0_20px_rgba(168,85,247,0.3)]' : 'bg-amber-500/10 border-amber-500/30 text-amber-300'}`}>
                                             {'🛠️ EN PRODUCCIÓN / AUDITORÍA'}
                                         </span>
                                     </div>
                                 )}

                                 {/* Ribbon Lanzamiento */}
                                 {!isDemo && isOfficialPromo && (
                                     <div className="absolute top-7 -left-12 -rotate-45 w-48 text-center bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-black py-1 shadow-[0_0_20px_rgba(245,158,11,0.4)] z-30 flex flex-col leading-tight border-y border-yellow-200">
                                         <span className="text-[11px] font-black tracking-widest uppercase mt-0.5">Lanzamiento</span>
                                         <span className="text-[9px] font-black tracking-[0.2em] uppercase mb-0.5 opacity-90">OFICIAL</span>
                                     </div>
                                 )}

                                {/* Carátula Maiko de alto contraste */}
                                {colors.image && (
                                    <div className="relative w-full h-56 overflow-hidden bg-black">
                                        <img
                                            src={colors.image}
                                            alt={bot.name}
                                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 contrast-[1.06] saturate-[1.12]"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d14] via-[#0b0d14]/25 to-transparent pointer-events-none" />
                                    </div>
                                )}

                                <CardHeader className="relative overflow-hidden pb-4 pt-4">

                                    <div className="flex justify-between items-start mb-3 relative z-10">
                                        <div className="flex flex-col gap-2 min-w-0 pr-2">
                                            {/* Promoción MAIKO PRO GOLD REAL */}
                                            {!isDemo && isOfficialPromo && (
                                                <div className="flex flex-col gap-1 items-start mb-1">
                                                    <FoundersLicenseCounter compact={true} />
                                                </div>
                                            )}
                                            {/* Nombre del bot */}
                                            <CardTitle className="text-xl font-black italic tracking-tighter uppercase transition-all duration-500 text-white group-hover:text-brand-light leading-tight">
                                            {formatBotName(bot.name, bot.instrument)}
                                            </CardTitle>
                                        </div>
                                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                                            <span className={`bg-gradient-to-br ${colors.badge} text-white px-2.5 py-1 rounded-full text-[9px] font-black tracking-widest shadow-lg uppercase whitespace-nowrap`}>
                                                {bot.instrument}
                                            </span>
                                            {isDemo && (
                                                <span className="bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[7px] font-black px-2 py-0.5 rounded-full tracking-widest uppercase whitespace-nowrap">
                                                    DEMO · 30 días
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <p className="text-xs text-text-muted line-clamp-3 font-light leading-relaxed opacity-70 group-hover:opacity-95 transition-opacity">
                                        {bot.description}
                                    </p>
                                </CardHeader>

                                <CardContent className="flex-grow relative z-10 px-5">
                                    <div className="space-y-3 p-4 rounded-2xl border bg-white/[0.02] border-white/5 backdrop-blur-sm">
                                        {/* Arquitectura — con truncate para evitar overflow */}
                                        <div className="flex justify-between items-center text-[10px] pb-2 border-b border-white/5 gap-3">
                                            <span className="text-text-muted uppercase tracking-[0.15em] font-bold shrink-0">Arquitectura</span>
                                            <span className={`font-black uppercase ${colors.accent} text-right leading-tight text-[9px] truncate max-w-[120px]`}>
                                                {bot.strategyType}
                                            </span>
                                        </div>
                                        {/* Factor Riesgo */}
                                        <div className="flex justify-between items-center text-[10px] pb-2 border-b border-white/5 gap-3">
                                            <span className="text-text-muted uppercase tracking-[0.15em] font-bold shrink-0">Factor Riesgo</span>
                                            <span className={`font-black uppercase text-[9px] ${bot.riskLevel === 'Low' ? 'text-success' : bot.riskLevel === 'High' ? 'text-danger' : 'text-amber-400'}`}>
                                                {bot.riskLevel}
                                            </span>
                                        </div>

                                        {/* Mini chart */}
                                        <div className="pt-1">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-[8px] uppercase tracking-[0.3em] font-black text-white/20 italic">Estado Algoritmo</span>
                                                <span className="flex items-center gap-1">
                                                    <div className={`w-1 h-1 rounded-full ${isOfficialPromo || isDemo ? 'bg-success animate-ping' : 'bg-amber-400'}`} />
                                                    <span className={`text-[8px] font-black tracking-widest uppercase ${isOfficialPromo || isDemo ? 'text-success' : 'text-amber-400'}`}>
                                                        {isDemo ? 'Live Demo' : isOfficialPromo ? 'Auditado' : 'Fase Pruebas'}
                                                    </span>
                                                </span>
                                            </div>
                                            <div className="h-10 flex items-end gap-1 w-full">
                                                {[25, 45, 30, 60, 55, 85, 70, 95, 80, 100].map((h, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex-1 rounded-t-sm transition-all duration-[1.5s] bg-gradient-to-t from-transparent via-success/10 to-success/60 opacity-40 group-hover:opacity-100"
                                                        style={{ height: `${h}%`, transitionDelay: `${i * 50}ms` }}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>

                                <CardFooter className="flex-col items-center mt-auto border-t border-white/5 pt-5 px-5 pb-5 bg-black/20 gap-3">
                                    {isLiveDemo ? (
                                        <>
                                            <div className="text-center py-1">
                                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[9px] font-black uppercase tracking-widest mb-1.5 shadow-sm">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                                                    <span>30 DÍAS DEMO · GRATIS</span>
                                                </div>
                                                <div className="text-[11px] font-black text-white uppercase tracking-wider italic">
                                                    {isBreakout ? "0 Rejilla · 1 Operación/Día (M5)" : "Escudo Techos/Suelos (M5)"}
                                                </div>
                                                <p className="text-[9px] text-amber-300 mt-0.5 font-medium">
                                                    {isBreakout ? "254M ticks reales (+297% · 16.26% DD · 0% ruina)" : "Validación en vivo en cuenta DEMO (30 días)"}
                                                </p>
                                            </div>
                                            <div className="flex flex-col gap-2 w-full">
                                                <Link href={`/bots/${bot.id}`} className="w-full">
                                                    <Button size="sm" className="w-full font-black uppercase tracking-[0.1em] text-[10px] h-10 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 text-slate-950 hover:brightness-110 shadow-lg shadow-emerald-500/25 border-none">
                                                        ⚡ Activar Demo Gratis (30 Días) →
                                                    </Button>
                                                </Link>
                                                <Link href={`/bots/${bot.id}#especificaciones`} className="w-full">
                                                    <Button size="sm" variant="outline" className="w-full font-black uppercase tracking-[0.1em] text-[9px] h-8 rounded-xl border-white/20 text-white hover:text-amber-300 hover:border-amber-400/40 bg-white/[0.03]">
                                                        {isBreakout ? "Ver Backtest & Monte Carlo 🔍" : "Ver Ficha del Bot 🔍"}
                                                    </Button>
                                                </Link>
                                            </div>
                                        </>
                                    ) : isOfficialReal ? (
                                        <>
                                            <div className="w-full text-center py-2.5 px-3 rounded-2xl bg-gradient-to-r from-amber-500/20 via-yellow-400/15 to-orange-500/20 border border-amber-400/60 shadow-inner">
                                                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/30 border border-rose-400/70 text-rose-100 text-[9px] font-black uppercase tracking-widest mb-1.5 animate-pulse">
                                                    <span>🔥 OFERTA DICIEMBRE · -50% DTO</span>
                                                </div>
                                                <div className="flex items-baseline justify-center gap-2">
                                                    {bot.originalPrice && bot.originalPrice > bot.price && (
                                                        <span className="text-sm font-bold text-slate-400 line-through decoration-rose-400 decoration-2">
                                                            ${bot.originalPrice}
                                                        </span>
                                                    )}
                                                    <span className="text-3xl font-black text-amber-300 italic tracking-tight drop-shadow-[0_0_12px_rgba(245,158,11,0.5)]">
                                                        ${bot.price}
                                                    </span>
                                                    <span className="text-[9px] font-black uppercase text-emerald-300 tracking-wider">
                                                        USD
                                                    </span>
                                                </div>
                                                <div className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mt-1">
                                                    ✓ DISPONIBLE YA · LICENCIA REAL + DEMO
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-2 w-full">
                                                <Link href={`/bots/${bot.id}`} className="w-full">
                                                    <Button size="sm" className="w-full font-black uppercase tracking-[0.08em] text-[10px] h-11 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 hover:brightness-110 shadow-xl shadow-amber-500/35 border-none">
                                                        ⚡ Conseguir Licencia Real (${bot.price})
                                                    </Button>
                                                </Link>
                                                <Link href={`/bots/${bot.id}#especificaciones`} className="w-full">
                                                    <Button size="sm" variant="outline" className="w-full font-black uppercase tracking-[0.1em] text-[9px] h-8 rounded-xl border-white/20 text-white hover:text-amber-300 hover:border-amber-400/40 bg-white/[0.03]">
                                                        Ver Backtest &amp; Monte Carlo 🔍
                                                    </Button>
                                                </Link>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="text-center py-1">
                                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-text-muted text-[9px] font-black uppercase tracking-widest mb-1.5">
                                                    <span>🛠️ EN PRODUCCIÓN / AUDITORÍA</span>
                                                </div>
                                                <div className="text-[11px] font-black text-white/75 uppercase tracking-wider italic">
                                                    Laboratorio KopyTrading
                                                </div>
                                                <p className="text-[9px] text-text-muted mt-0.5">
                                                    En auditoría — Próximamente disponible
                                                </p>
                                            </div>
                                            <div className="flex flex-col gap-1.5 w-full">
                                                <Link href={`/bots/${bot.id}#especificaciones`} className="w-full">
                                                    <Button size="sm" variant="outline" className="w-full font-black uppercase tracking-[0.1em] text-[9px] h-9 rounded-xl border-white/15 text-white/70 hover:text-white bg-white/[0.02]">
                                                        Ver Ficha 🔍
                                                    </Button>
                                                </Link>
                                            </div>
                                        </>
                                    )}
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
