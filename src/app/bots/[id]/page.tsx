import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/Button";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { Metadata } from "next";
import { ReviewSection } from "@/components/reviews/ReviewSection";
import { VisualTestimonials } from "@/components/reviews/VisualTestimonials";
import { OfferCountdown } from "@/components/OfferCountdown";
import { FoundersLicenseCounter } from "@/components/FoundersLicenseCounter";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const bot = await prisma.botProduct.findUnique({
        where: { id: id }
    });
    if (!bot) {
        return {
            title: "Bot No Encontrado | KopyTrading",
            description: "El algoritmo solicitado no existe o no está disponible."
        };
    }

    const url = `https://www.kopytrading.com/bots/${id}`;
    const imageUrl = bot.imageUrl ? `https://www.kopytrading.com${bot.imageUrl}` : "https://www.kopytrading.com/og-image.png";

    return {
        title: `${bot.name} | Expert Advisor MT5`,
        description: `${bot.description} Algoritmo optimizado para ${bot.instrument} utilizando estrategia de ${bot.strategyType}.`,
        keywords: [bot.name, bot.instrument, bot.strategyType, "expert advisor mt5", "trading automático"],
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: `${bot.name} | Bot de Trading MT5`,
            description: bot.description,
            url: url,
            siteName: "KopyTrading",
            type: "website",
            images: [
                {
                    url: imageUrl,
                    alt: bot.name,
                }
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: `${bot.name} | Bot de Trading MT5`,
            description: bot.description,
            images: [imageUrl],
        }
    };
}

const GOLD_DEMO_BOT_ID  = "cmn9hf8yc0000vhbcq9hbxk0j";
const ASIAN_DEMO_BOT_ID = "cmx7mhb0c0000vhx4vgdkaaxr";
const GOLD_REAL_BOT_ID  = "cmn9hf9440001vhbclffx9no6";
const ASIAN_REAL_BOT_ID = "cmx7mhb6f0001vhx4dyhx8e4a";
const BTC_REAL_BOT_ID   = "cmn9hf9bm0003vhbckaamkqal";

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
        <span className="block break-words">
            {highlightedName}
        </span>
    );
};

export default async function BotDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const session = await getServerSession(authOptions);
    const isOwner = session?.user?.email === "viajaconsakura@gmail.com" || session?.user?.email === "viajaconsakura";

    const bot = await prisma.botProduct.findUnique({
        where: { id: id }
    });

    if (!bot || (!bot.isActive && !isOwner)) {
        redirect("/bots");
    }

    let userHasPurchase = false;
    if (session?.user?.email) {
        const purchase = await prisma.purchase.findFirst({
            where: {
                user: { email: session.user.email },
                botProductId: bot.id
            }
        });
        if (purchase) userHasPurchase = true;
    }
    const canAccessFullManual = isOwner || userHasPurchase;

    const demoBot = await prisma.botProduct.findUnique({
        where: { id: GOLD_DEMO_BOT_ID }
    });
    const demoIsUpcoming = demoBot ? (demoBot.status === "UPCOMING" || demoBot.status === "MAINTENANCE") : true;
    const isUpcoming = bot.status === "UPCOMING" || bot.status === "MAINTENANCE";

    const colors = {
        'XAUUSD': { accent: 'text-purple-400', badge: 'bg-purple-500/20 text-purple-400 border-purple-500/30', glow: 'bg-purple-500/5', button: 'bg-purple-600 hover:bg-purple-500 shadow-purple-500/40', shadow: 'shadow-purple-500/20' },
        'BTCUSD': { accent: 'text-amber-400', badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30', glow: 'bg-amber-500/5', button: 'bg-amber-600 hover:bg-amber-500 shadow-amber-500/40', shadow: 'shadow-amber-500/20' },
        'EURUSD': { accent: 'text-emerald-400', badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', glow: 'bg-emerald-500/5', button: 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/40', shadow: 'shadow-emerald-500/20' },
        'USDJPY': { accent: 'text-rose-400', badge: 'bg-rose-500/20 text-rose-400 border-rose-500/30', glow: 'bg-rose-500/5', button: 'bg-rose-600 hover:bg-rose-500 shadow-rose-500/40', shadow: 'shadow-rose-500/20' },
    }[bot.instrument as string] || { accent: 'text-brand-light', badge: 'bg-brand/20 text-brand-light border-brand/30', glow: 'bg-brand/5', button: 'bg-brand hover:bg-brand-light shadow-brand/40', shadow: 'shadow-brand/20' };

    const isDemo = bot.id === GOLD_DEMO_BOT_ID || bot.id === ASIAN_DEMO_BOT_ID || (bot.status === "ACTIVE" && bot.name.toUpperCase().includes("DEMO"));
    const isActiveReal = bot.status === "ACTIVE" && !isDemo;

    const productUrl = `https://www.kopytrading.com/bots/${bot.id}`;
    const productImageUrl = bot.imageUrl ? `https://www.kopytrading.com${bot.imageUrl}` : "https://www.kopytrading.com/og-image.png";

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden max-w-full relative">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Product",
                        "name": bot.name,
                        "description": bot.description,
                        "image": productImageUrl,
                        "url": productUrl,
                        "category": "Trading Software",
                        "brand": { "@type": "Brand", "name": "KopyTrading" },
                        "sku": bot.id,
                        "offers": {
                            "@type": "Offer",
                            "price": bot.price || 100,
                            "priceCurrency": "EUR",
                            "availability": "https://schema.org/InStock",
                            "url": productUrl,
                            "priceValidUntil": "2027-12-31",
                            "shippingDetails": {
                                "@type": "OfferShippingDetails",
                                "shippingRate": {
                                    "@type": "MonetaryAmount",
                                    "value": "0.00",
                                    "currency": "EUR"
                                },
                                "shippingDestination": {
                                    "@type": "DefinedRegion",
                                    "addressCountry": "ES"
                                },
                                "deliveryTime": {
                                    "@type": "ShippingDeliveryTime",
                                    "handlingTime": {
                                        "@type": "QuantitativeValue",
                                        "minValue": 0,
                                        "maxValue": 0,
                                        "unitCode": "DAY"
                                    },
                                    "transitTime": {
                                        "@type": "QuantitativeValue",
                                        "minValue": 0,
                                        "maxValue": 0,
                                        "unitCode": "DAY"
                                    }
                                }
                            },
                            "hasMerchantReturnPolicy": {
                                "@type": "MerchantReturnPolicy",
                                "applicableCountry": "ES",
                                "returnPolicyCategory": "https://schema.org/MerchantReturnNotPermitted",
                                "merchantReturnDays": 0
                            }
                        }
                    })
                }}
            />
            {/* Background Aesthetic Blur */}
            <div className={`absolute top-0 right-0 w-[600px] h-[600px] ${colors.glow} blur-[120px] rounded-full pointer-events-none -mr-40 -mt-20 opacity-40`} />
            <div className={`absolute bottom-0 left-0 w-[400px] h-[400px] ${colors.glow} blur-[100px] rounded-full pointer-events-none -ml-20 -mb-20 opacity-20`} />

            <div className="max-w-7xl mx-auto relative z-10 w-full overflow-hidden">
                <div className="mb-10 pl-1">
                    <Link href="/bots" className="text-text-muted hover:text-white transition-all text-xs flex items-center gap-2 uppercase tracking-widest font-black">
                        <span className="text-lg">←</span> Volver al Marketplace
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full">
                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-8 min-w-0 w-full">
                        <div className="glass-card p-6 sm:p-12 border border-white/10 relative overflow-hidden group">
                            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-${bot.instrument === 'XAUUSD' ? 'purple-500' : bot.instrument === 'BTCUSD' ? 'amber-500' : 'brand'}/50 to-transparent`} />
                            
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                                <div className="max-w-full">
                                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
                                        <span className={`px-4 py-1 rounded-full text-[10px] font-black tracking-[0.2em] border uppercase ${colors.badge}`}>
                                            {bot.instrument}
                                        </span>
                                        <span className="text-[10px] text-text-muted font-bold uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">
                                            Algorithmic Asset
                                        </span>
                                        <span className="text-[10px] font-bold uppercase tracking-widest bg-success/10 text-success px-3 py-1 rounded-full border border-success/20 animate-pulse">
                                            ✨ NUEVA VERSIÓN v{bot.version || '11.35'}
                                        </span>
                                        {isDemo && (
                                            <span className="text-[10px] font-bold uppercase tracking-widest bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full border border-amber-500/20">
                                                DEMO · 7 Días
                                            </span>
                                        )}
                                    </div>
                                    <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase italic leading-[0.9]">
                                        {formatBotName(bot.name, bot.instrument, true)}
                                    </h1>
                                </div>
                                <div className="flex flex-col items-start md:items-end">
                                    <div className="text-[10px] text-text-muted font-black uppercase tracking-widest mb-1">Estrategia Base</div>
                                    <div className="text-xl font-bold text-white uppercase italic">{bot.strategyType}</div>
                                </div>
                            </div>

                            <div className="prose prose-invert max-w-none relative mt-8">
                                <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] sm:tracking-[0.3em] flex items-center gap-3">
                                    <span>Tesis de Inversión</span>
                                    <div className="flex-1 h-[1px] bg-white/5"></div>
                                </h3>
                                <p className="text-base sm:text-lg text-text-muted leading-relaxed font-light whitespace-pre-wrap break-words drop-shadow-sm">
                                    {bot.description}
                                </p>
                                
                                {/* STATUS OVERLAYS for Detail Page */}
                                {bot.status === "MAINTENANCE" && (
                                    <div className="mt-12 bg-amber-500/10 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-6 text-center shadow-2xl shadow-amber-500/10 animate-pulse">
                                        <p className="text-amber-400 font-black flex items-center justify-center gap-3 uppercase tracking-widest text-sm italic">
                                            <span className="text-xl">⚙️</span> CALIBRACIÓN TÉCNICA EN CURSO
                                        </p>
                                        <p className="text-[10px] text-amber-500/60 mt-2 uppercase tracking-widest">El acceso a este modelo está restringido temporalmente por mantenimiento.</p>
                                    </div>
                                )}
                                {bot.status === "UPCOMING" && (
                                    <div className="mt-12 bg-brand/10 backdrop-blur-xl border border-brand/30 rounded-2xl p-6 text-center shadow-2xl shadow-brand/10">
                                        <p className="text-brand-light font-black flex items-center justify-center gap-3 uppercase tracking-widest text-sm italic animate-pulse">
                                            <span className="text-xl">🚀</span> PRÓXIMO LANZAMIENTO
                                        </p>
                                        <p className="text-[10px] text-brand-light/75 mt-2 uppercase tracking-widest leading-relaxed">
                                            Este algoritmo de alta frecuencia se encuentra en fase de optimización final.
                                            <br />Vuelve pronto para adquirir tu licencia o ponte en contacto para la preventa.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div id="especificaciones" className="scroll-mt-28 grid md:grid-cols-2 gap-8 w-full max-w-full">
                            <div className="glass-card p-6 sm:p-8 border border-white/5 space-y-6 w-full overflow-hidden">
                                <h3 className="text-[10px] sm:text-xs font-black text-white uppercase tracking-[0.2em] sm:tracking-[0.3em] flex items-center gap-3 flex-wrap">
                                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${bot.riskLevel === 'Low' ? 'bg-success' : 'bg-amber-500'}`}></span>
                                    Especificaciones Técnicas
                                </h3>

                                <div className="grid grid-cols-2 gap-4 sm:gap-8">
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-text-muted uppercase tracking-widest">Timeframe Oficial</p>
                                        <p className="text-xl font-black text-white italic">{bot.timeframes || 'M5'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-text-muted uppercase tracking-widest">Capital Sugerido</p>
                                        <p className="text-xl font-black text-white italic">${bot.minCapital ? bot.minCapital.toLocaleString() : (bot.name.includes('CENT') ? '50' : '1.000')}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-text-muted uppercase tracking-widest">Plataforma</p>
                                        <p className="text-xl font-black text-white italic">MT5 (Nativo)</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-text-muted uppercase tracking-widest">Corte de Seguridad</p>
                                        <p className="text-base font-black text-amber-400 italic">Viernes 19:00</p>
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-text-muted">
                                    <span>Gestión: <strong>SOS Dinámico + Breakeven</strong></span>
                                    <span className="text-emerald-400 font-bold">1:100+ Apalancamiento</span>
                                </div>
                            </div>

                            <div className="glass-card p-6 sm:p-8 border border-white/5 relative overflow-hidden w-full flex flex-col justify-between">
                                <div>
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
                                        <h4 className="text-[9px] sm:text-[10px] font-black text-white uppercase tracking-[0.2em] sm:tracking-[0.3em] break-words">Rendimiento Auditado 2026</h4>
                                        <span className="text-[9px] bg-success/10 text-success px-3 py-1 rounded-full border border-success/20 font-black uppercase tracking-widest self-start sm:self-auto">Backtest M5 Oficial v11.35</span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 relative z-10">
                                        <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                                            <p className="text-[9px] text-text-muted mb-1 uppercase tracking-widest font-black">Profit Factor (PF)</p>
                                            <p className="text-3xl font-black text-success italic">3.12</p>
                                            <span className="text-[9px] text-text-muted">Auditado 10 Meses (4.733 trades)</span>
                                        </div>
                                        <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                                            <p className="text-[9px] text-text-muted mb-1 uppercase tracking-widest font-black">Drawdown Máx Equidad</p>
                                            <p className="text-3xl font-black text-amber-400 italic">11.61%</p>
                                            <span className="text-[9px] text-text-muted">$378.08 (Riesgo Controlado)</span>
                                        </div>
                                        <div className="bg-white/[0.02] p-3 rounded-2xl border border-white/5">
                                            <p className="text-[8px] text-text-muted mb-0.5 uppercase tracking-widest font-black">Tasa de Acierto</p>
                                            <p className="text-xl font-black text-white italic">93.18%</p>
                                            <span className="text-[8px] text-success font-medium">4.410 / 4.733 positivas</span>
                                        </div>
                                        <div className="bg-white/[0.02] p-3 rounded-2xl border border-white/5">
                                            <p className="text-[8px] text-text-muted mb-0.5 uppercase tracking-widest font-black">Ratio Sharpe</p>
                                            <p className="text-xl font-black text-white italic">15.96</p>
                                            <span className="text-[8px] text-emerald-400 font-medium">Élite institucional</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-text-muted flex items-center justify-between">
                                    <span>Pérdida Capital Inicial: <strong className="text-success">0.00 $</strong></span>
                                    <span>Factor Recuperación: <strong className="text-white">15.05x</strong></span>
                                </div>
                            </div>
                        </div>

                        {/* SECCIÓN DE AUDITORÍA VISUAL DEL BACKTEST, MONTE CARLO Y STRESS TESTING */}
                        {bot.name.toUpperCase().includes("ASIAN") ? (
                        <div className="glass-card p-6 sm:p-8 border border-cyan-500/20 w-full overflow-hidden space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400">Auditoría Cuantitativa 2 Años • Sesión Asiática</div>
                                    <h4 className="text-xl font-black text-white uppercase italic tracking-tight">Auditoría Oficial 2025–2026 (XAUUSD · M1)</h4>
                                </div>
                                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
                                    ✓ Calidad 99% · 7.423 Operaciones
                                </div>
                            </div>

                            <p className="text-xs text-text-muted font-light leading-relaxed">
                                Auditoría cuantitativa de 2 años completos (Enero 2025 – Noviembre 2026) operando exclusivamente en sesión asiática (02:00–10:00) sobre XAUUSD M1 con reversión de picos, cierre conjunto desde precio medio y Stop Loss progresivo (% al inicio + techo máximo fijo en $). 12 de 12 meses del calendario en positivo y 0.00% de riesgo de ruina en 1.000 simulaciones Monte Carlo.
                            </p>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                                        <span>📈 Curva de Balance y Patrimonio 2 Años (2025–2026)</span>
                                        <span className="text-emerald-400 font-black">+$25.485,32 (LR 0.98)</span>
                                    </div>
                                    <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl p-1">
                                        <img
                                            src="/images/backtests/backtest_asian_2y_curva.png"
                                            alt="Curva 2 Años MAIKO PRO ASIAN v1 (2025-2026)"
                                            className="w-full h-auto rounded-xl object-contain hover:scale-[1.01] transition-transform duration-300"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                                        <span>📊 Informe Detallado MT5 (2025–2026 • 12/12 Meses en Verde)</span>
                                        <span className="text-amber-400 font-bold">Sharpe: 26.80 | Profit Factor: 2.66</span>
                                    </div>
                                    <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl p-1">
                                        <img
                                            src="/images/backtests/backtest_asian_2y_informe.png"
                                            alt="Informe Oficial MT5 MAIKO PRO ASIAN v1"
                                            className="w-full h-auto rounded-xl object-contain hover:scale-[1.01] transition-transform duration-300"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                                        <span>🎲 Simulación Monte Carlo (1.000 Escenarios • 2.929 Cadenas)</span>
                                        <span className="text-cyan-400 font-bold">Riesgo de Ruina: 0.00%</span>
                                    </div>
                                    <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl p-1">
                                        <img
                                            src="/images/backtests/backtest_asian_monte_carlo.png"
                                            alt="Simulación Monte Carlo MAIKO PRO ASIAN v1"
                                            className="w-full h-auto rounded-xl object-contain hover:scale-[1.01] transition-transform duration-300"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/5">
                                <div className="bg-white/[0.03] p-3.5 rounded-xl border border-white/5">
                                    <div className="text-[9px] uppercase tracking-widest text-text-muted font-bold">Beneficio 2 Años</div>
                                    <div className="text-lg font-black text-emerald-400">+$25.485</div>
                                    <div className="text-[9px] text-text-muted">Desde $1.000 (2025–2026)</div>
                                </div>
                                <div className="bg-white/[0.03] p-3.5 rounded-xl border border-white/5">
                                    <div className="text-[9px] uppercase tracking-widest text-text-muted font-bold">Cadenas Positivas</div>
                                    <div className="text-lg font-black text-white">98.94%</div>
                                    <div className="text-[9px] text-text-muted">Duración media: 10m 29s</div>
                                </div>
                                <div className="bg-white/[0.03] p-3.5 rounded-xl border border-white/5">
                                    <div className="text-[9px] uppercase tracking-widest text-text-muted font-bold">Recuperación</div>
                                    <div className="text-lg font-black text-amber-400">29.66x</div>
                                    <div className="text-[9px] text-text-muted">Profit Factor: 2.66</div>
                                </div>
                                <div className="bg-white/[0.03] p-3.5 rounded-xl border border-white/5">
                                    <div className="text-[9px] uppercase tracking-widest text-text-muted font-bold">Drawdown Máx</div>
                                    <div className="text-lg font-black text-slate-200">3.19%</div>
                                    <div className="text-[9px] text-emerald-400/80">Riesgo Ruina: 0.00%</div>
                                </div>
                            </div>

                            {/* Comparativa 1 Año (2026) vs 2 Años (2025-2026) */}
                            <div className="pt-4 border-t border-white/10 space-y-3">
                                <div className="text-[11px] font-black uppercase tracking-widest text-amber-400">📊 Comparativa Histórica: 1 Año (2026) vs 2 Años (2025–2026)</div>
                                <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/30">
                                    <table className="w-full text-left text-xs">
                                        <thead className="bg-white/[0.04] text-text-muted uppercase text-[10px]">
                                            <tr>
                                                <th className="p-3">Métrica Auditada (XAUUSD M1 · 02–10h)</th>
                                                <th className="p-3 text-right text-cyan-300">1 Año (2026)</th>
                                                <th className="p-3 text-right text-emerald-300">2 Años (2025–2026)</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5 text-white/90">
                                            <tr><td className="p-3 text-text-muted">Beneficio Neto (desde $1.000)</td><td className="p-3 text-right font-bold text-emerald-400">+$19.470,34</td><td className="p-3 text-right font-bold text-emerald-400">+$25.485,32</td></tr>
                                            <tr><td className="p-3 text-text-muted">Factor de Beneficio (Profit Factor)</td><td className="p-3 text-right font-bold">3.14</td><td className="p-3 text-right font-bold">2.66</td></tr>
                                            <tr><td className="p-3 text-text-muted">Factor de Recuperación</td><td className="p-3 text-right font-bold text-amber-400">20.97x</td><td className="p-3 text-right font-bold text-amber-400">29.66x</td></tr>
                                            <tr><td className="p-3 text-text-muted">Rectitud Curva (LR Correlation)</td><td className="p-3 text-right font-bold">0.96</td><td className="p-3 text-right font-bold">0.98</td></tr>
                                            <tr><td className="p-3 text-text-muted">Drawdown Máx. Equidad</td><td className="p-3 text-right font-bold">4.43%</td><td className="p-3 text-right font-bold">3.19%</td></tr>
                                            <tr><td className="p-3 text-text-muted">Riesgo de Ruina (Monte Carlo)</td><td className="p-3 text-right font-bold text-cyan-400">0.00%</td><td className="p-3 text-right font-bold text-cyan-400">0.00%</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                        ) : (
                        <div className="glass-card p-6 sm:p-8 border border-white/10 w-full overflow-hidden space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-400">Auditoría Cuantitativa y Curva de Rendimiento</div>
                                    <h4 className="text-xl font-black text-white uppercase italic tracking-tight">Auditoría Oficial 2026 (XAUUSD · M5)</h4>
                                </div>
                                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
                                    ✓ Calidad de Historial 100% (Real Ticks)
                                </div>
                            </div>

                            <p className="text-xs text-text-muted font-light leading-relaxed">
                                Auditoría cuantitativa oficial ejecutada sobre datos reales de ticks de alta fidelidad durante 10 meses completos de 2026. La curva de balance refleja el crecimiento sostenido del algoritmo protegiendo el capital ante noticias macroeconómicas (bloqueos quirúrgicos), cerrando el mercado los viernes y operando estrictamente alineado con la tendencia institucional de marco superior.
                            </p>

                            {/* Capturas Oficiales Auditadas (Curva e Informe) */}
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                                        <span>📈 Curva de Crecimiento de Balance y Patrimonio (2026)</span>
                                        <span className="text-emerald-400 font-black">+802.1% Neto (+$5.020,35)</span>
                                    </div>
                                    <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl p-1">
                                        <img 
                                            src="/images/backtests/backtest_2026_curva.png" 
                                            alt="Curva de Balance y Patrimonio MAIKO PRO GOLD YANE v11.35 2026" 
                                            className="w-full h-auto rounded-xl object-contain hover:scale-[1.01] transition-transform duration-300"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                                        <span>📊 Informe Detallado de Métricas Institucionales (MT5)</span>
                                        <span className="text-amber-400 font-bold">Sharpe: 15.96 | Profit Factor: 3.12</span>
                                    </div>
                                    <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl p-1">
                                        <img 
                                            src="/images/backtests/backtest_2026_informe.png" 
                                            alt="Informe de Rendimiento MAIKO PRO GOLD YANE v11.35 2026" 
                                            className="w-full h-auto rounded-xl object-contain hover:scale-[1.01] transition-transform duration-300"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                                        <span>🎲 Auditoría Cuantitativa Monte Carlo (2.000 Simulaciones)</span>
                                        <span className="text-cyan-400 font-bold">Riesgo de Ruina: 0.00%</span>
                                    </div>
                                    <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl p-1">
                                        <img 
                                            src="/images/backtests/backtest_monte_carlo.png" 
                                            alt="Simulación Monte Carlo MAIKO PRO GOLD YANE v11.35 2026" 
                                            className="w-full h-auto rounded-xl object-contain hover:scale-[1.01] transition-transform duration-300"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                                        <span>🛡️ Pruebas de Estrés Institucional y Resistencia a Cisnes Negros</span>
                                        <span className="text-purple-400 font-bold">Calmar: 45.29 | Sin Outliers</span>
                                    </div>
                                    <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl p-1">
                                        <img 
                                            src="/images/backtests/backtest_stress_testing.png" 
                                            alt="Pruebas de Estrés Institucional MAIKO PRO GOLD YANE v11.35 2026" 
                                            className="w-full h-auto rounded-xl object-contain hover:scale-[1.01] transition-transform duration-300"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Tarjetas de Métricas Clave */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/5">
                                <div className="bg-white/[0.03] p-3.5 rounded-xl border border-white/5">
                                    <div className="text-[9px] uppercase tracking-widest text-text-muted font-bold">Beneficio Neto</div>
                                    <div className="text-lg font-black text-emerald-400">+$5.020,35</div>
                                    <div className="text-[9px] text-text-muted">Depósito: $1.000 (Saldo: $6.020)</div>
                                </div>
                                <div className="bg-white/[0.03] p-3.5 rounded-xl border border-white/5">
                                    <div className="text-[9px] uppercase tracking-widest text-text-muted font-bold">Tasa de Acierto</div>
                                    <div className="text-lg font-black text-white">93.18%</div>
                                    <div className="text-[9px] text-text-muted">4.410 / 4.733 ganadas</div>
                                </div>
                                <div className="bg-white/[0.03] p-3.5 rounded-xl border border-white/5">
                                    <div className="text-[9px] uppercase tracking-widest text-text-muted font-bold">Profit Factor</div>
                                    <div className="text-lg font-black text-amber-400">3.12</div>
                                    <div className="text-[9px] text-text-muted">Recuperación: 15.05x</div>
                                </div>
                                <div className="bg-white/[0.03] p-3.5 rounded-xl border border-white/5">
                                    <div className="text-[9px] uppercase tracking-widest text-text-muted font-bold">Drawdown Máx</div>
                                    <div className="text-lg font-black text-slate-200">11.61%</div>
                                    <div className="text-[9px] text-emerald-400/80">Riesgo Ruina: 0.00%</div>
                                </div>
                            </div>
                        </div>

                        )}

                        {/* CONSEJOS DE USO Y RESUMEN DE PARÁMETROS CONFIGURABLES */}
                        <div className="glass-card p-6 sm:p-10 border border-emerald-500/20 w-full overflow-hidden space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Guía Práctica para Clientes</div>
                                    <h5 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-tight">
                                        💡 Consejos de Uso y Parámetros Configurables
                                    </h5>
                                </div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-black uppercase tracking-widest self-start sm:self-auto">
                                    ✓ Preconfigurado de Serie
                                </span>
                            </div>

                            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-xs text-emerald-100 leading-relaxed">
                                <strong className="text-emerald-300">✅ Configuración Recomendada de Serie:</strong> Todos los parámetros ya vienen calibrados con nuestros valores oficiales auditados. <strong>No necesitas cambiar nada técnico</strong>: solo pega tu clave en <code className="px-1.5 py-0.5 rounded bg-black/40 text-amber-300 font-mono">MiLicencia</code> y deja el bot trabajar con su configuración por defecto.
                            </div>

                            {bot.name.toUpperCase().includes("ASIAN") ? (
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                                        <h6 className="text-xs font-black uppercase tracking-widest text-cyan-300 flex items-center gap-2">
                                            <span>🎯</span> Cuándo Funciona Mejor (ASIAN v1 · M1)
                                        </h6>
                                        <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                                            <li>• <strong className="text-white">Escenario ideal:</strong> Brilla especialmente en <strong className="text-cyan-300">mercados oscilantes (subidas y bajadas en rango)</strong>, típico de la sesión asiática y fases de consolidación del Oro.</li>
                                            <li>• <strong className="text-white">Modo Día opcional:</strong> Viene en <em>Solo Asia</em> por defecto. Si activas el Modo Día desde el propio gráfico para operar también durante la jornada europea/americana, respeta siempre el lotaje prudente.</li>
                                            <li>• <strong className="text-white">Paciencia ante picos bruscos:</strong> En movimientos muy verticales el bot corta automáticamente con su Stop Loss de protección y pausa unos minutos antes de volver a analizar; déjalo trabajar sin cerrar manualmente por miedo.</li>
                                            <li>• <strong className="text-white">Meta diaria opcional:</strong> Puedes mantener un objetivo fijo diario para que el bot descanse automáticamente al conseguirlo.</li>
                                        </ul>
                                    </div>

                                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                                        <h6 className="text-xs font-black uppercase tracking-widest text-amber-300 flex items-center gap-2">
                                            <span>⚙️</span> Qué Puedes Ajustar en MT5 (Valores por Defecto)
                                        </h6>
                                        <div className="space-y-2 text-[11px] text-slate-300">
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">LoteBase</span><span className="text-emerald-300 font-bold">0.02 (editable en HUD)</span></div>
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">StopLossEmergenciaPct</span><span className="text-amber-300 font-bold">10.0% (cuenta inicial)</span></div>
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">StopLossMaxDolares</span><span className="text-amber-300 font-bold">400.0$ (techo máximo)</span></div>
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">MinutosPausaTrasSL</span><span className="text-cyan-300 font-bold">5 min (pausa seguridad)</span></div>
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">TargetDiarioDolares</span><span className="text-emerald-300 font-bold">50.0$ (0 = sin límite)</span></div>
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">HoraInicioAsia / FinAsia</span><span className="text-white font-bold">02:00 – 10:00 (Broker)</span></div>
                                            <div className="flex justify-between gap-2"><span className="font-mono text-white">OperarTambienDeDia</span><span className="text-slate-300 font-bold">OFF de serie (hasta 21h)</span></div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                                        <h6 className="text-xs font-black uppercase tracking-widest text-amber-300 flex items-center gap-2">
                                            <span>🎯</span> Cuándo Funciona Mejor (YANE v11.35 · M5)
                                        </h6>
                                        <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                                            <li>• <strong className="text-white">Escenario ideal:</strong> Brilla especialmente en jornadas de <strong className="text-amber-300">tendencia limpia y estructurada</strong> (lunes a jueves) con retrocesos ordenados en Oro.</li>
                                            <li>• <strong className="text-white">Fin de semana protegido:</strong> Recomendamos mantener desactivada la operativa de viernes (ya viene así por defecto) para evitar cierres bruscos de mercado.</li>
                                            <li>• <strong className="text-white">Capital y lotaje prudente:</strong> Empieza siempre con el lotaje base recomendado (<code className="text-emerald-300">0.01</code> por cada $1.000) y comprueba su ritmo primero en cuenta DEMO.</li>
                                            <li>• <strong className="text-white">Noticias de alto impacto:</strong> En días de decisiones de tipos (FED) o datos NFP puedes pausar nuevas entradas con un clic desde tu panel móvil.</li>
                                        </ul>
                                    </div>

                                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                                        <h6 className="text-xs font-black uppercase tracking-widest text-emerald-300 flex items-center gap-2">
                                            <span>⚙️</span> Qué Puedes Ajustar en MT5 (Valores por Defecto)
                                        </h6>
                                        <div className="space-y-2 text-[11px] text-slate-300">
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">LoteAtaque</span><span className="text-emerald-300 font-bold">0.01 (por cada $1.000)</span></div>
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">TargetDiario</span><span className="text-emerald-300 font-bold">20.0$ (meta diaria)</span></div>
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">PorcentajeStopLoss</span><span className="text-amber-300 font-bold">15.0% (protección serie)</span></div>
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">StopLossMaxDolares</span><span className="text-amber-300 font-bold">0.0 (opcional techo $)</span></div>
                                            <div className="flex justify-between gap-2 pb-1.5 border-b border-white/5"><span className="font-mono text-white">OperarViernes</span><span className="text-cyan-300 font-bold">OFF (solo Lunes–Jueves)</span></div>
                                            <div className="flex justify-between gap-2"><span className="font-mono text-white">HoraCierreViernes</span><span className="text-white font-bold">21:00 (cierre forzoso)</span></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="glass-card p-6 sm:p-10 border border-white/10 w-full overflow-hidden">
                            <h5 className="text-xl sm:text-2xl font-black text-white mb-6 uppercase italic flex items-center gap-4">
                                <span className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-xl shadow-inner border border-white/10 italic">#</span>
                                Recursos del Algoritmo
                            </h5>
                            
                            <div className="mb-8 bg-brand/5 border border-brand/20 p-4 rounded-xl flex gap-4 items-start">
                                <div className="text-brand text-xl mt-0.5">🔄</div>
                                <div>
                                    <h6 className="text-sm font-bold text-white mb-1 uppercase tracking-wider">Políticas de Actualización y Transparencia</h6>
                                    <p className="text-xs text-text-muted leading-relaxed">
                                        Para garantizar el rendimiento óptimo y la seguridad de las cuentas de trading, <strong>puedes consultar libremente el resumen técnico y el temario oficial del manual</strong>. El paquete descargable de producción (manual completo de 11 páginas en PDF, archivo de configuración institucional .SET y ejecutable .EX5) se suministra al activar la Demo o adquirir la licencia.
                                    </p>
                                </div>
                            </div>
                            
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="glass-card bg-white/[0.02] p-6 border border-white/5 hover:border-brand/30 transition-all group/dl relative overflow-hidden flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`text-[10px] font-black uppercase tracking-[0.2em] ${colors.accent}`}>Ficha Técnica y Guía</div>
                                            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                                                canAccessFullManual ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                                            }`}>
                                                {canAccessFullManual ? "✓ Acceso Desbloqueado" : "Previsualización Abierta"}
                                            </span>
                                        </div>
                                        <h6 className="text-lg font-black text-white mb-2 uppercase italic">Manual de Operativa v11.35</h6>
                                        <p className="text-xs text-text-muted mb-4 font-light leading-relaxed">
                                            Guía oficial con arquitectura algorítmica M5, sistema de cobertura SOS dinámico, protocolo de seguridad de fin de semana (corte viernes 19:00) y checklist de VPS.
                                        </p>

                                        {/* Puntos destacados del manual */}
                                        <div className="space-y-1.5 py-3 border-t border-b border-white/5 text-[11px] text-slate-300">
                                            <div className="flex items-center gap-2">
                                                <span className="text-amber-400 text-xs">📊</span>
                                                <span>Timeframe Oficial: <strong>M5 en XAUUSD</strong></span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-emerald-400 text-xs">🛡️</span>
                                                <span>Cierre de Seguridad: <strong>Viernes 19:00 (GMT+2/3)</strong></span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-purple-400 text-xs">⚡</span>
                                                <span>Gestión de Salida: <strong>Breakeven Dinámico Automático</strong></span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-blue-400 text-xs">🌐</span>
                                                <span>Conectividad: <strong>WebRequest kopytrading.com</strong></span>
                                            </div>
                                        </div>

                                        {/* Temario desplegable del manual */}
                                        <details className="mt-4 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-left text-xs group/details cursor-pointer">
                                            <summary className="font-bold text-amber-300 flex items-center justify-between list-none">
                                                <span>📋 Ver Índice de Contenidos (11 Páginas)</span>
                                                <span className="text-[10px] text-text-muted group-open/details:rotate-180 transition-transform">▼</span>
                                            </summary>
                                            <div className="mt-3 space-y-1.5 text-text-muted border-t border-white/5 pt-3 font-light text-[11px]">
                                                <p>• <strong>Cap. 1:</strong> Requisitos de infraestructura, MT5 y spreads ECN</p>
                                                <p>• <strong>Cap. 2:</strong> Instalación del archivo .EX5 y permisos WebRequest</p>
                                                <p>• <strong>Cap. 3:</strong> Entradas (Inputs): Lotaje base (0.01 por 1.000$) y SL Equidad</p>
                                                <p>• <strong>Cap. 4:</strong> Algoritmo SOS dinámico y salidas en breakeven</p>
                                                <p>• <strong>Cap. 5:</strong> Protocolo de horarios y corte de fin de semana (Viernes 19:00)</p>
                                                <p>• <strong>Cap. 6:</strong> Diagnóstico de incidencias frecuentes y preguntas oficiales</p>
                                            </div>
                                        </details>
                                    </div>

                                    <div className="pt-4 mt-2">
                                        {canAccessFullManual ? (
                                            <a 
                                                href={bot.pdfFilePath || (bot.instrument === 'BTCUSD' ? '/uploads/Manual_Maiko_Pro_BTC.pdf' : bot.name.includes('CENT') ? '/uploads/Manual_Maiko_Pro_Cent.pdf' : '/uploads/Manual_Maiko_Pro_Gold.pdf')} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 border border-emerald-400/40 text-xs font-black text-slate-950 transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98] uppercase tracking-wider"
                                            >
                                                <span>📖 Descargar Manual Oficial Completo (.PDF)</span>
                                                <span className="text-sm">↗</span>
                                            </a>
                                        ) : (
                                            <Link 
                                                href={`/checkout/${bot.id}`}
                                                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 border border-amber-400/40 text-xs font-black text-slate-950 transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98] uppercase tracking-wider text-center"
                                            >
                                                <span>⚡ Activar Licencia y Desbloquear Manual</span>
                                                <span className="text-sm">→</span>
                                            </Link>
                                        )}
                                    </div>
                                </div>

                                <div className="glass-card bg-white/[0.02] p-6 border border-white/5 hover:border-white/20 transition-all group/dl relative overflow-hidden flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-success">Optimización</div>
                                            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 font-bold uppercase tracking-widest">SET File Listo</span>
                                        </div>
                                        <h6 className="text-lg font-black text-white mb-2 uppercase italic">Ajustes Institucionales M5</h6>
                                        <p className="text-xs text-text-muted mb-4 font-light leading-relaxed">
                                            Archivo de configuración con calibración oficial: gestión dinámica de capital, sistema de cobertura institucional y protección automática de fin de semana.
                                        </p>
                                        <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-1 text-[11px] text-slate-300 mb-4">
                                            <div className="flex justify-between">
                                                <span className="text-text-muted">Carga en MT5:</span>
                                                <strong className="text-white">1 Clic (Importar .set)</strong>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-text-muted">Compatibilidad:</span>
                                                <strong className="text-emerald-400">Cuentas ECN / RAW</strong>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pt-3 border-t border-white/5">
                                        {canAccessFullManual ? (
                                            <a 
                                                href="/uploads/bots/CONFIGURACION_GANADORA_V11.35.set" 
                                                download 
                                                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-amber-500/30 text-xs font-bold text-amber-300 hover:text-white transition-all uppercase tracking-wider"
                                            >
                                                <span>⚙️ Descargar Preset Ganador (.SET)</span>
                                                <span>⬇️</span>
                                            </a>
                                        ) : (
                                            <div className="flex items-center gap-3 pt-2">
                                                <div className="flex-1 h-[2px] bg-white/5 overflow-hidden">
                                                    <div className="h-full bg-emerald-400/40 w-full"></div>
                                                </div>
                                                <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest whitespace-nowrap">Incluido con Licencia / Demo</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            
                            <p className="text-center text-[10px] text-text-muted uppercase tracking-[0.2em] mt-10 opacity-70">
                                La previsualización de arquitectura y datos cuantitativos es pública. El manual oficial completo (.PDF de 11 páginas), el preset institucional (.SET) y el robot ejecutable (.EX5) se entregan tras activar la versión Demo o adquirir la licencia.
                            </p>
                        </div>
                        
                        {/* REVIEWS SECTION */}
                        <ReviewSection botProductId={bot.id} />
                        
                        {/* VISUAL TESTIMONIALS SECTION */}
                        <VisualTestimonials />
                        
                    </div>

                    {/* Sidebar Purchase Card */}
                    <div className="lg:col-span-4 min-w-0 w-full">
                        <div className={`sticky top-28 glass-card p-6 sm:p-10 border-white/10 border shadow-2xl ${colors.shadow} relative overflow-hidden group/side w-full`}>
                            {/* Decorative Glow */}
                            <div className={`absolute -top-24 -right-24 w-48 h-48 ${colors.glow} blur-[80px] rounded-full group-hover/side:opacity-100 opacity-50 transition-opacity`} />
                            
                            {/* Estado / Disponibilidad */}
                            <div className="text-center mb-8 pb-8 border-b border-white/5 relative z-10">
                                {isDemo ? (
                                    <>
                                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-3 shadow-sm">
                                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                                            <span>DEMO ACTIVA · 7 DÍAS MT5</span>
                                        </div>
                                        <div className="flex items-baseline justify-center gap-2 mb-2">
                                            <span className="text-4xl sm:text-5xl font-black text-white italic tracking-tighter">${bot.price.toFixed(0)}</span>
                                            <span className="text-xs font-black uppercase text-emerald-400 tracking-widest">EUR · Acceso Inmediato</span>
                                        </div>
                                        <p className="text-xs text-slate-300 font-light leading-relaxed max-w-xs mx-auto">
                                            Activa tu licencia Demo de 7 días al instante por 1€ con PayPal, o consíguela <strong className="text-emerald-300">100% GRATIS</strong> completando los tests de nuestra Academia.
                                        </p>
                                    </>
                                ) : isActiveReal ? (
                                    <>
                                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-200 text-[10px] font-black uppercase tracking-widest mb-3 animate-pulse">
                                            <span>🔥 OFERTA DICIEMBRE · -50% DTO</span>
                                        </div>
                                        <div className="flex items-baseline justify-center gap-2.5 mb-2">
                                            {bot.originalPrice && bot.originalPrice > bot.price && (
                                                <span className="text-lg font-bold text-slate-400 line-through decoration-rose-400 decoration-2">
                                                    ${bot.originalPrice}
                                                </span>
                                            )}
                                            <span className="text-4xl sm:text-5xl font-black text-amber-300 italic tracking-tighter">
                                                ${bot.price}
                                            </span>
                                            <span className="text-xs font-black uppercase text-emerald-400 tracking-widest">EUR</span>
                                        </div>
                                        <p className="text-xs text-slate-300 font-light leading-relaxed max-w-xs mx-auto">
                                            Licencia oficial para cuenta REAL de MetaTrader 5 con actualizaciones y panel de control remoto incluidos.
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-black uppercase tracking-widest mb-4">
                                            <span>⚙️ EN REVISIÓN</span>
                                        </div>
                                        <div className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight mb-2">
                                            Actualizando a Nueva Versión
                                        </div>
                                        <p className="text-xs text-text-muted font-light leading-relaxed max-w-xs mx-auto">
                                            Estamos trabajando en una nueva actualización técnica para este algoritmo comercial. Los accesos se habilitarán tras concluir la homologación.
                                        </p>
                                    </>
                                )}
                            </div>

                            {/* Features list */}
                            <div className="space-y-4 mb-10 relative z-10">
                                {(isDemo ? [
                                    '✓ Compilación Nativa .ex5',
                                    '✓ Acceso Exclusivo Demo MT5',
                                    '✓ Dashboard Connectivity',
                                    '✓ Soporte Técnico Directo',
                                    '✓ Válido por 7 Días',
                                ] : [
                                    '✓ Compilación Nativa .ex5',
                                    '✓ Soporte Técnico Directo',
                                    '✓ Dashboard Connectivity',
                                    '✓ Licencia Vinculada a Cuenta',
                                    '✓ Actualizaciones Gratuitas Incluidas',
                                ]).map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 text-sm text-text-muted group/item">
                                        <div className={`w-1.5 h-1.5 rounded-full ${isDemo ? 'bg-amber-400/60' : 'bg-white/20'} group-hover/item:bg-brand-light transition-colors`}></div>
                                        <span className="font-medium group-hover/item:text-white transition-colors">{item}</span>
                                    </div>
                                ))}
                            </div>

                            {/* CTAs */}
                            <div className="space-y-3 relative z-10">
                                {isDemo ? (
                                    <>
                                        <Link href={`/checkout/${bot.id}`} className="block w-full">
                                            <Button 
                                                size="lg" 
                                                fullWidth 
                                                className="text-xs py-5 uppercase tracking-widest font-black bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-xl shadow-amber-500/30 border-none transition-all hover:scale-[1.02] active:scale-[0.98]"
                                            >
                                                💳 Activar Demo Inmediata (${bot.price.toFixed(0)}€ · PayPal) →
                                            </Button>
                                        </Link>

                                        <Link href="/academia" className="block w-full">
                                            <Button 
                                                size="md" 
                                                fullWidth 
                                                variant="outline" 
                                                className="text-[11px] py-4 uppercase tracking-wider font-black border-emerald-400/50 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 hover:text-white transition-all"
                                            >
                                                🎓 O Consíguela GRATIS en la Academia →
                                            </Button>
                                        </Link>

                                        {canAccessFullManual && (
                                            <Link href="/dashboard" className="block w-full">
                                                <Button size="sm" fullWidth variant="outline" className="text-[10px] py-3.5 uppercase tracking-widest font-black border-amber-400/40 text-amber-300 hover:bg-amber-500/10">
                                                    🚀 Ya tienes licencia · Ir a Mi Dashboard
                                                </Button>
                                            </Link>
                                        )}

                                        <Link href="/resultados" className="block pt-1">
                                            <Button size="sm" fullWidth variant="outline" className="text-[10px] py-4 uppercase tracking-widest font-black border-white/10 text-white/70 hover:text-white hover:bg-white/5">
                                                📊 Ver Backtests & Auditoría Completa
                                            </Button>
                                        </Link>
                                    </>
                                ) : isActiveReal ? (
                                    <>
                                        <Link href={`/checkout/${bot.id}`} className="block w-full">
                                            <Button 
                                                size="lg" 
                                                fullWidth 
                                                className="text-xs py-5 uppercase tracking-widest font-black bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-xl shadow-amber-500/35 border-none transition-all hover:scale-[1.02] active:scale-[0.98]"
                                            >
                                                ⚡ Adquirir Licencia Real (${bot.price}€) →
                                            </Button>
                                        </Link>
                                        <Link href={`/bots/${bot.name.toUpperCase().includes("ASIAN") ? ASIAN_DEMO_BOT_ID : GOLD_DEMO_BOT_ID}`} className="block">
                                            <Button size="sm" fullWidth variant="outline" className="text-[10px] py-4 uppercase tracking-widest font-black border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/10">
                                                🧪 Probar Versión Demo Primero ($1 / Gratis)
                                            </Button>
                                        </Link>
                                        <Link href="/resultados" className="block">
                                            <Button size="sm" fullWidth variant="outline" className="text-[10px] py-4 uppercase tracking-widest font-black border-white/10 text-white/70 hover:text-white hover:bg-white/5">
                                                📊 Ver Backtests & Auditoría Completa
                                            </Button>
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] text-center">
                                            <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Estado actual:</span>
                                            <div className="text-sm font-black text-amber-400 uppercase tracking-wider mt-1">
                                                🛠️ Revisión y Calibración en Curso
                                            </div>
                                        </div>
                                        <Link href={`/bots/${GOLD_DEMO_BOT_ID}`} className="block">
                                            <Button size="lg" fullWidth className="text-xs py-5 uppercase tracking-widest font-black bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-xl shadow-amber-500/25 border-none">
                                                ⚡ Probar Versión Demo →
                                            </Button>
                                        </Link>
                                        <Link href="/bots" className="block">
                                            <Button size="sm" fullWidth variant="outline" className="text-xs py-4 uppercase tracking-widest font-black border-white/20 text-white hover:bg-white/5">
                                                ← Volver al Catálogo
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>

                            <div className="mt-8 pt-5 border-t border-white/10 space-y-3">
                                <div className="flex items-center justify-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">
                                    <svg className="w-3.5 h-3.5 text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                    <span>Pago 100% Seguro y Cifrado</span>
                                </div>
                                <div className="flex flex-wrap items-center justify-center gap-2">
                                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#003087]/60 to-[#0070ba]/40 border border-[#009cde]/50 shadow-sm shadow-[#0070ba]/20">
                                        <span className="text-[11px] font-black italic tracking-tight text-white">Pay</span><span className="text-[11px] font-black italic tracking-tight text-[#4cc3ff] -ml-1">Pal</span>
                                    </span>
                                    <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#1a1f71]/70 to-[#253b80]/50 border border-blue-400/40 text-[11px] font-black italic tracking-widest text-white shadow-sm">
                                        VISA
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/15 text-[10px] font-bold text-slate-100 shadow-sm">
                                        <span className="inline-flex items-center">
                                            <span className="w-3 h-3 rounded-full bg-[#EB001B] inline-block" />
                                            <span className="w-3 h-3 rounded-full bg-[#F79E1B] -ml-1.5 inline-block opacity-90" />
                                        </span>
                                        <span>Mastercard</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/40 text-[10px] font-black tracking-wider text-emerald-300 shadow-sm">
                                        <svg className="w-3 h-3 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                            <path d="m9 12 2 2 4-4" />
                                        </svg>
                                        <span>SSL 256-BIT</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
