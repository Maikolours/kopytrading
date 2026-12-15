import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { DashboardRefresher } from "@/components/DashboardRefresher";
import { DashboardContainer } from "@/components/DashboardContainer";
// Evitar cacheo
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    // Obtener ID real del usuario de forma robusta
    let currentUserId = (session.user as any).id;
    if (!currentUserId && session.user.email) {
        const dbUser = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true }
        });
        currentUserId = dbUser?.id;
    }

    if (!currentUserId) {
        redirect("/login");
    }

    // Obtener compras del usuario y deduplicar (priorizar LIFE sobre TRIAL)
    let purchases: any[] = [];
    let error: string | null = null;
    try {
        purchases = await prisma.purchase.findMany({
            where: { userId: currentUserId },
            include: { 
                botProduct: true,
                botSettings: {
                    orderBy: { updatedAt: 'desc' }
                },
                activePositions: {
                    orderBy: { updatedAt: 'desc' }
                },
                pastTrades: {
                    where: {
                        closedAt: {
                            gte: new Date(new Date().setHours(0, 0, 0, 0))
                        }
                    },
                    orderBy: { closedAt: 'desc' },
                    take: 200
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    } catch (e) {
        error = "No se pudieron cargar tus bots.";
    }

    // Deeply serialize the data to ensure only POJOs are passed to the client (Dates to strings)
    const serializedPurchases = JSON.parse(JSON.stringify(purchases));

    return (
        <div className="min-h-screen pt-28 sm:pt-32 pb-8 px-2 sm:px-6 lg:px-8 w-full max-w-full overflow-x-hidden">
            <DashboardRefresher />
            <div className="max-w-5xl mx-auto">
                <div className="mb-3 pb-2 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Mi Panel de Trading</h1>
                        <p className="text-xs text-text-muted">Hola, {session.user.name || session.user.email}</p>
                    </div>
                    {(session.user as any).role === "ADMIN" && (
                        <Link href="/admin">
                            <Button variant="outline" size="sm" className="border-brand-light text-brand-light text-xs py-1 px-3 h-auto">
                                Panel Admin
                            </Button>
                        </Link>
                    )}
                </div>

                {error && (
                    <div className="bg-danger/10 border border-danger/20 p-3 rounded-xl text-danger mb-4">
                        <p className="font-bold text-sm">Error de Sistema:</p>
                        <p className="text-xs opacity-80">{error}</p>
                        <p className="text-[10px] mt-1 italic opacity-60">Prueba a recargar en unos minutos.</p>
                    </div>
                )}

                <h2 className="sr-only">Mis Bots Comprados</h2>

                {purchases.length === 0 ? (
                    <div className="glass-card border border-dashed border-white/20 p-12 text-center rounded-2xl">
                        <div className="w-16 h-16 rounded-full bg-surface-light/50 flex items-center justify-center mx-auto mb-4 text-2xl">
                            🤖
                        </div>
                        <h3 className="text-lg font-medium text-white mb-2">Aún no tienes ningún bot</h3>
                        <p className="text-text-muted mb-6">Explora nuestro marketplace y potencia tu trading en MetaTrader 5 (MT5).</p>
                        <Link href="/bots">
                            <Button size="md">Ver Marketplace</Button>
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-3.5 py-2.5 text-[11px] leading-relaxed text-amber-100/85">
                            <span className="mt-0.5 shrink-0 text-amber-400">ℹ️</span>
                            <p>
                                <strong className="text-amber-300 font-bold">Aviso de telemetría (refresco cada ~20s):</strong>{" "}
                                Los datos de balance, flotante y operaciones son aproximados y se actualizan automáticamente cada{" "}
                                <strong className="text-white">20 segundos</strong> mientras esta pestaña está abierta, por lo que pueden presentar unos segundos de retraso respecto a tu bróker. Para cotización al segundo o cierres urgentes, utiliza siempre tu terminal <strong className="text-white">MetaTrader 5</strong>.
                            </p>
                        </div>
                        <DashboardContainer purchases={serializedPurchases} />
                    </>
                )}
            </div>
        </div>
    );
}
