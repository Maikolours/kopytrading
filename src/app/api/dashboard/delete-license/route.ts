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
            return NextResponse.json({ error: "Falta purchaseId" }, { status: 400 });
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
            select: { id: true, userId: true, amount: true, expiresAt: true }
        });
        if (!purchase) {
            return NextResponse.json({ error: "Licencia no encontrada" }, { status: 404 });
        }

        const isAdmin = dbUser.role === "ADMIN";
        if (purchase.userId !== dbUser.id && !isAdmin) {
            return NextResponse.json({ error: "Sin permisos para eliminar esta licencia" }, { status: 403 });
        }

        const isExpired = purchase.expiresAt ? new Date(purchase.expiresAt).getTime() < Date.now() : false;
        if (!isAdmin && purchase.amount > 0 && !isExpired) {
            return NextResponse.json(
                { error: "No se puede eliminar una licencia de pago activa" },
                { status: 400 }
            );
        }

        const cmds = await prisma.remoteCommand.findMany({
            where: { purchaseId },
            select: { id: true }
        });
        const cmdIds = cmds.map((c) => c.id);

        await prisma.$transaction([
            ...(cmdIds.length > 0
                ? [prisma.commandExecution.deleteMany({ where: { commandId: { in: cmdIds } } })]
                : []),
            prisma.remoteCommand.deleteMany({ where: { purchaseId } }),
            prisma.botSettings.deleteMany({ where: { purchaseId } }),
            prisma.licenseSession.deleteMany({ where: { purchaseId } }),
            prisma.livePosition.deleteMany({ where: { purchaseId } }),
            prisma.tradeHistory.deleteMany({ where: { purchaseId } }),
            prisma.purchase.delete({ where: { id: purchaseId } })
        ]);

        revalidatePath("/dashboard");
        return NextResponse.json({ success: true });
    } catch (err: any) {
        console.error("Delete License Error:", err);
        return NextResponse.json({ error: "Error eliminando licencia" }, { status: 500 });
    }
}
