import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 });
        }

        const { purchaseId } = await req.json();
        if (!purchaseId || typeof purchaseId !== "string") {
            return NextResponse.json({ error: "Missing purchaseId" }, { status: 400 });
        }

        const dbUser = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true, role: true }
        });
        if (!dbUser) {
            return NextResponse.json({ error: "Usuario no encontrado" }, { status: 401 });
        }

        const purchase = await prisma.purchase.findUnique({
            where: { id: purchaseId },
            select: { userId: true }
        });
        if (!purchase) {
            return NextResponse.json({ error: "Licencia no encontrada" }, { status: 404 });
        }
        if (purchase.userId !== dbUser.id && dbUser.role !== "ADMIN") {
            return NextResponse.json({ error: "Sin permisos" }, { status: 403 });
        }

        await prisma.$transaction([
            prisma.livePosition.deleteMany({ where: { purchaseId } }),
            prisma.tradeHistory.deleteMany({ where: { purchaseId } }),
            prisma.botSettings.deleteMany({ where: { purchaseId } })
        ]);

        await prisma.purchase.update({
            where: { id: purchaseId },
            data: {
                lastSync: null,
                balance: 0,
                equity: 0
            }
        });

        revalidatePath("/dashboard");
        return NextResponse.json({ success: true });
    } catch (err: any) {
        console.error("Cleanup Error:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
