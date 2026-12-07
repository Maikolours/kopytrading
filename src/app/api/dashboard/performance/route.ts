import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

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
    date: string;
    profit: number;
    count: number;
    wins: number;
    losses: number;
    breakeven: number;
    trades: TradeItem[];
}

function formatDateMadrid(date: Date): string {
    try {
        const parts = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Europe/Madrid",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        }).formatToParts(date);
        const y = parts.find((p) => p.type === "year")?.value;
        const m = parts.find((p) => p.type === "month")?.value;
        const d = parts.find((p) => p.type === "day")?.value;
        if (y && m && d) return `${y}-${m}-${d}`;
    } catch {
        // Fallback to UTC ISO date
    }
    return date.toISOString().split("T")[0];
}

export async function GET(request: Request) {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
        return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    let userId = (session.user as any).id;
    if (!userId && session.user.email) {
        const dbUser = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true },
        });
        userId = dbUser?.id;
    }
    if (!userId) {
        return NextResponse.json({ error: "Usuario no encontrado" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const purchaseId = searchParams.get("purchaseId");
    const accountType = searchParams.get("accountType"); // "all" | "real" | "demo"
    const onlyReal = searchParams.get("onlyReal") === "true";

    try {
        const where: any = {
            purchase: { userId },
            ...(purchaseId ? { purchaseId } : {}),
        };

        if (accountType === "real" || (!accountType && onlyReal)) {
            where.isReal = true;
        } else if (accountType === "demo") {
            where.isReal = false;
        }

        const history = await prisma.tradeHistory.findMany({
            where,
            orderBy: { closedAt: "asc" },
            include: {
                purchase: {
                    select: {
                        id: true,
                        botProduct: {
                            select: { name: true },
                        },
                    },
                },
            },
        });

        const performanceByDay: Record<string, DaySummary> = {};

        history.forEach((trade) => {
            const day = formatDateMadrid(trade.closedAt);
            if (!performanceByDay[day]) {
                performanceByDay[day] = {
                    date: day,
                    profit: 0,
                    count: 0,
                    wins: 0,
                    losses: 0,
                    breakeven: 0,
                    trades: [],
                };
            }

            const entry = performanceByDay[day];
            const p = Number(trade.profit) || 0;
            entry.profit = Number((entry.profit + p).toFixed(2));
            entry.count += 1;
            if (p > 0) entry.wins += 1;
            else if (p < 0) entry.losses += 1;
            else entry.breakeven += 1;

            entry.trades.push({
                id: trade.id,
                ticket: trade.ticket,
                type: trade.type,
                symbol: trade.symbol,
                lots: trade.lots,
                openPrice: trade.openPrice,
                closePrice: trade.closePrice,
                profit: p,
                closedAt: trade.closedAt.toISOString(),
                account: trade.account,
                isReal: trade.isReal,
                purchaseId: trade.purchaseId,
                botName: trade.purchase?.botProduct?.name || "Bot",
            });
        });

        const dailyData = Object.values(performanceByDay).sort((a, b) =>
            a.date.localeCompare(b.date)
        );

        return NextResponse.json({ dailyData });
    } catch (error: any) {
        console.error("Performance API Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
