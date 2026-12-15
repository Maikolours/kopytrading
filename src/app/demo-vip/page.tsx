"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";

interface ActivatedLicense {
    botId: string;
    botName: string;
    licenseKey: string;
    ex5FilePath: string | null;
    pdfFilePath: string | null;
    alreadyExisted: boolean;
    expiresAt: string | null;
}

const BOTS_IN_MAINTENANCE = false;

function DemoVipContent() {
    if (BOTS_IN_MAINTENANCE) {
        return (
            <div className="min-h-screen pt-32 pb-20 px-4 flex items-center justify-center">
                <div className="max-w-xl w-full rounded-3xl border border-amber-500/30 bg-black/70 backdrop-blur-xl p-8 sm:p-10 text-center space-y-5 shadow-2xl">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-widest">
                        🔧 Mantenimiento Técnico en Curso
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        Estamos actualizando y auditando nuestros algoritmos
                    </h1>
                    <p className="text-sm text-white/70 leading-relaxed">
                        Las pruebas gratuitas y descargas de <strong>MAIKO PRO GOLD YANE</strong> y <strong>MAIKO PRO ASIAN</strong> se encuentran temporalmente pausadas mientras completamos una nueva auditoría técnica en ticks reales para ofrecerte la máxima calidad.
                    </p>
                    <p className="text-xs text-white/50">
                        Si quieres que te avisemos en cuanto volvamos a abrir las descargas, únete a nuestro canal oficial de Telegram:
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <a
                            href="https://t.me/Kopytrading"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 rounded-xl bg-brand hover:bg-brand-light text-white text-xs font-black uppercase tracking-wider transition-all"
                        >
                            Ir al Canal de Telegram →
                        </a>
                        <Link
                            href="/"
                            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition-all"
                        >
                            Volver al inicio
                        </Link>
                    </div>
                </div>
            </div>
        );
    }
    const searchParams = useSearchParams();
    const { data: session } = useSession();

    const refTag =
        searchParams?.get("cliente") ||
        searchParams?.get("ref") ||
        searchParams?.get("utm_source") ||
        "invitado_vip";

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [licenses, setLicenses] = useState<ActivatedLicense[] | null>(null);
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    const effectiveEmail = session?.user?.email || email;

    async function handleActivate(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        if (!effectiveEmail || !effectiveEmail.includes("@")) {
            setError("Introduce un correo electrónico válido.");
            return;
        }
        if (!session?.user && password.length < 6) {
            setError("Elige una contraseña de al menos 6 caracteres para tu panel.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/demo-vip", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name || session?.user?.name || "",
                    email: effectiveEmail,
                    password: password || undefined,
                    ref: refTag,
                }),
            });
            const data = await res.json();

            if (!res.ok || !data.success) {
                setError(data.error || "No se pudo activar tu acceso gratuito.");
                setLoading(false);
                return;
            }

            if (data.autoLogin?.email && data.autoLogin?.password) {
                await signIn("credentials", {
                    email: data.autoLogin.email,
                    password: data.autoLogin.password,
                    redirect: false,
                });
            }

            setLicenses(data.licenses || []);
        } catch (err) {
            setError("Error de conexión. Inténtalo de nuevo en unos segundos.");
        } finally {
            setLoading(false);
        }
    }

    function copyLicense(key: string) {
        navigator.clipboard.writeText(key);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
    }

    return (
        <main className="min-h-screen pt-24 pb-16 px-4 bg-[#050505] text-white relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-3xl mx-auto relative z-10 space-y-8">
                {/* Header VIP */}
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[11px] font-black uppercase tracking-[0.2em] shadow-lg shadow-emerald-500/10">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        <span>🎁 PASE INVITADO VIP · 100% GRATIS</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight leading-tight">
                        Descarga Gratis Nuestros{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-amber-300">
                            2 Bots Demo (30 Días)
                        </span>
                    </h1>

                    <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
                        Has entrado con un <strong>enlace privado de invitación</strong>. Te saltas el pago de 1€ y los tests de la Academia: activa al instante tus licencias gratuitas para MetaTrader 5.
                    </p>
                </div>

                {/* Qué incluye */}
                <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-gradient-to-b from-emerald-950/60 to-black/60 border border-emerald-400/40 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                                XAUUSD · M5
                            </span>
                            <span className="text-[10px] font-bold text-amber-300 uppercase">PF 3.98 Auditado</span>
                        </div>
                        <h2 className="text-lg font-black italic uppercase text-white">
                            MAIKO PRO GOLD YANE DEMO v11.35
                        </h2>
                        <p className="text-xs text-slate-300 leading-relaxed">
                            Algoritmo de precisión en Oro (M5) con protección institucional, gestión de riesgo automática y control remoto desde tu panel web.
                        </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-gradient-to-b from-cyan-950/60 to-black/60 border border-cyan-400/40 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                                XAUUSD · M1
                            </span>
                            <span className="text-[10px] font-bold text-amber-300 uppercase">0.00% Ruina (2 Años)</span>
                        </div>
                        <h2 className="text-lg font-black italic uppercase text-white">
                            MAIKO PRO ASIAN DEMO v1
                        </h2>
                        <p className="text-xs text-slate-300 leading-relaxed">
                            Motor algorítmico de alta frecuencia diseñado para sesión asiática y modo día en Oro (M1) con historial auditado de 2 años.
                        </p>
                    </div>
                </div>

                {/* Formulario o Licencias Activadas */}
                {!licenses ? (
                    <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl">
                        <form onSubmit={handleActivate} className="space-y-5">
                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                <div>
                                    <h3 className="text-lg font-black uppercase italic text-white">
                                        {session?.user
                                            ? "Activar con tu cuenta actual"
                                            : "Crea tu cuenta en 10 segundos"}
                                    </h3>
                                    <p className="text-xs text-slate-400">
                                        Sin tarjeta · Sin PayPal · Descarga inmediata de archivos .EX5 + Licencias
                                    </p>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs line-through text-slate-500 font-bold">2.00€</span>
                                    <div className="text-xl font-black text-emerald-400 italic">0.00€</div>
                                </div>
                            </div>

                            {session?.user ? (
                                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-sm text-emerald-200">
                                    Sesión iniciada como <strong className="text-white">{session.user.email}</strong>. Pulsa el botón inferior para desbloquear gratis los 2 bots Demo en tu panel.
                                </div>
                            ) : (
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-300 pl-1">
                                            Tu Nombre
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Ej: Carlos"
                                            className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400 text-sm"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-300 pl-1">
                                            Tu Correo Electrónico
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="ejemplo@correo.com"
                                            className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400 text-sm"
                                        />
                                    </div>
                                    <div className="space-y-1.5 sm:col-span-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-300 pl-1">
                                            Crea una Contraseña (para entrar a tu Dashboard)
                                        </label>
                                        <input
                                            type="password"
                                            required
                                            minLength={6}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Mínimo 6 caracteres"
                                            className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400 text-sm"
                                        />
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs font-medium text-center">
                                    ⚠️ {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:brightness-110 disabled:opacity-50 text-slate-950 font-black uppercase tracking-wider text-sm shadow-xl shadow-emerald-500/25 transition-all cursor-pointer"
                            >
                                {loading
                                    ? "Activando tus 2 licencias VIP..."
                                    : "🎁 Desbloquear y Descargar los 2 Bots Demo GRATIS →"}
                            </button>

                            <p className="text-[10px] text-center text-slate-500">
                                Invitación exclusiva válida para cuentas DEMO de MetaTrader 5 durante 30 días. Al continuar aceptas el{" "}
                                <Link href="/legal/riesgo" className="underline hover:text-slate-300">
                                    Aviso de Riesgo
                                </Link>
                                .
                            </p>
                        </form>
                    </div>
                ) : (
                    <div className="glass-card p-6 sm:p-8 rounded-3xl border border-emerald-400/50 bg-emerald-950/20 space-y-6 shadow-2xl">
                        <div className="text-center space-y-2">
                            <div className="text-4xl">🎉</div>
                            <h2 className="text-2xl font-black uppercase italic text-emerald-300">
                                ¡Licencias VIP Activadas con Éxito!
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-300">
                                Copia tu clave de licencia, descárgate los archivos <strong>.EX5</strong> y pégalos en tu MetaTrader 5 (cuenta DEMO).
                            </p>
                        </div>

                        <div className="space-y-4">
                            {licenses.map((lic) => (
                                <div
                                    key={lic.botId}
                                    className="p-5 rounded-2xl bg-black/50 border border-white/10 space-y-3"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                        <h3 className="text-base font-black uppercase italic text-white">
                                            🤖 {lic.botName}
                                        </h3>
                                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 self-start">
                                            ✓ Activa · 30 Días Demo
                                        </span>
                                    </div>

                                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                                        <div className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-xs text-amber-300 break-all">
                                            Licencia: <strong className="text-white">{lic.licenseKey}</strong>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => copyLicense(lic.licenseKey)}
                                            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all cursor-pointer shrink-0"
                                        >
                                            {copiedKey === lic.licenseKey ? "✅ ¡Copiada!" : "📋 Copiar Clave"}
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap gap-2 pt-1">
                                        {lic.ex5FilePath && (
                                            <a
                                                href={`/api/download/${lic.licenseKey}?type=ex5`}
                                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider hover:brightness-110 transition-all"
                                            >
                                                ⬇️ Descargar Bot (.EX5)
                                            </a>
                                        )}
                                        {lic.pdfFilePath && (
                                            <a
                                                href={lic.pdfFilePath}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                download
                                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs uppercase tracking-wider transition-all"
                                            >
                                                📖 Manual (.PDF)
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                            <Link
                                href="/dashboard"
                                className="px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-xs uppercase tracking-widest text-center hover:brightness-110 transition-all shadow-lg"
                            >
                                🚀 Ir a Mi Panel de Control (/dashboard) →
                            </Link>
                            <Link
                                href="/resultados"
                                className="px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-xs uppercase tracking-widest text-center transition-all"
                            >
                                📊 Ver Auditorías Completas
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

export default function DemoVipPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen pt-28 flex items-center justify-center bg-[#050505] text-slate-400 text-sm">
                    Cargando pase VIP...
                </main>
            }
        >
            <DemoVipContent />
        </Suspense>
    );
}
