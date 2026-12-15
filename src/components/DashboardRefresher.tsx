"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const REFRESH_INTERVAL_MS = 20_000;

export function DashboardRefresher() {
    const router = useRouter();
    const lastRefreshRef = useRef<number>(Date.now());

    useEffect(() => {
        const triggerRefresh = () => {
            if (document.visibilityState !== "visible") return;
            lastRefreshRef.current = Date.now();
            router.refresh();
        };

        const interval = setInterval(triggerRefresh, REFRESH_INTERVAL_MS);

        const handleVisibilityChange = () => {
            if (
                document.visibilityState === "visible" &&
                Date.now() - lastRefreshRef.current >= REFRESH_INTERVAL_MS
            ) {
                triggerRefresh();
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            clearInterval(interval);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [router]);

    return null;
}
