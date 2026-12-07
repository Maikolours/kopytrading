"use client";

import { useEffect, useRef, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";

function VisitorTrackerInternal() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { data: session, status } = useSession();
    const lastTrackedPath = useRef<string | null>(null);

    useEffect(() => {
        // 0. Esperar a que cargue la sesión antes de decidir si rastrear (evita registrar al dueño en el primer milisegundo)
        if (status === "loading") {
            return;
        }

        // 1. Si el usuario logueado es cualquiera de los correos propios de administración, marcar dispositivo y NO rastrear jamás
        const emailLower = (session?.user?.email || "").toLowerCase().trim();
        const roleUpper = String((session?.user as any)?.role || "").toUpperCase();
        const isOwnerEmail =
            emailLower.includes("viajaconsakura") ||
            emailLower.includes("rakerusan") ||
            emailLower.includes("rakerussan") ||
            emailLower.includes("kopytradingpro") ||
            emailLower.includes("maikolours") ||
            roleUpper === "ADMIN";

        if (isOwnerEmail) {
            if (typeof window !== "undefined") {
                try {
                    localStorage.setItem("kopy_admin_device", "true");
                } catch {}
            }
            return;
        }

        // 2. No rastrear llamadas a la administración, login ni a la API interna
        if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api") || pathname === "/login") {
            return;
        }

        // 3. Si este dispositivo está marcado como Administrador, NO rastrear jamás
        if (typeof window !== "undefined") {
            try {
                const isAdminDevice = localStorage.getItem("kopy_admin_device") === "true";
                if (isAdminDevice) {
                    return;
                }
            } catch {}
        }

        // 4. Ignorar localhost o previsualizaciones efímeras internas de Vercel
        if (typeof window !== "undefined") {
            const hostname = window.location.hostname;
            if (hostname === "localhost" || hostname === "127.0.0.1") {
                return;
            }
        }

        const currentFullPath = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");

        // Evitar doble registro en el mismo render
        if (lastTrackedPath.current === currentFullPath) {
            return;
        }
        lastTrackedPath.current = currentFullPath;

        // 5. Identificador anónimo persistente por visitante (permanece a través de diferentes días en el mismo navegador)
        let visitorId = "";
        if (typeof window !== "undefined") {
            try {
                visitorId = localStorage.getItem("kopy_vid") || "";
                if (!visitorId) {
                    visitorId = "vid_" + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
                    localStorage.setItem("kopy_vid", visitorId);
                }
            } catch {
                // Fallback silencioso si localStorage está bloqueado
            }
        }

        // Comprobar parámetros de cliente o campaña
        const vipMatch = pathname?.match(/^\/vip\/([^/?#]+)/i);
        const clientTag = searchParams?.get("cliente") || searchParams?.get("ref") || searchParams?.get("utm_campaign") || (vipMatch ? decodeURIComponent(vipMatch[1]) : null);
        const referrer = typeof document !== "undefined" ? document.referrer : "";
        const userEmail = session?.user?.email || null;

        // Enviar evento de tracking al servidor de forma asíncrona
        const trackHit = async () => {
            try {
                await fetch("/api/analytics/track", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        path: pathname,
                        referrer: referrer,
                        clientTag: clientTag,
                        userEmail: userEmail,
                        visitorId: visitorId,
                    }),
                    keepalive: true,
                });
            } catch {
                // Silencioso para no interferir con la navegación del usuario
            }
        };

        const timer = setTimeout(trackHit, 800);
        return () => clearTimeout(timer);
    }, [pathname, searchParams, session, status]);

    return null;
}

export function VisitorTracker() {
    return (
        <Suspense fallback={null}>
            <VisitorTrackerInternal />
        </Suspense>
    );
}
