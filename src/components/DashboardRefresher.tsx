"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function DashboardRefresher() {
    const router = useRouter();

    useEffect(() => {
        // Refrescar los datos del servidor cada 60 segundos solo si la pestaña está visible
        const interval = setInterval(() => {
            if (typeof document !== "undefined" && document.hidden) return;
            router.refresh();
        }, 60000);

        return () => clearInterval(interval);
    }, [router]);

    return null; // Componente invisible
}
