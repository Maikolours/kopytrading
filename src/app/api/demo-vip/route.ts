import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { sendWelcomeEmail } from "@/lib/email";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

const DEMO_BOT_IDS = [
    "cmn9hf8yc0000vhbcq9hbxk0j", // MAIKO PRO GOLD YANE DEMO v11.35
    "cmxgk3mhv0000vhvoqao94qeq", // MAIKO ASIAN BREAKOUT PRO (DEMO 30 DIAS)
];

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        const body = await req.json();

        const rawEmail = (body.email || session?.user?.email || "").trim().toLowerCase();
        const rawName = (body.name || "").trim();
        const rawPassword = (body.password || "").trim();

        if (!rawEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
            return NextResponse.json(
                { error: "Introduce un correo electrónico válido." },
                { status: 400 }
            );
        }

        // Buscar o crear usuario
        let user = await prisma.user.findUnique({ where: { email: rawEmail } });
        let isNewUser = false;
        let autoLoginPassword: string | null = null;

        if (!user) {
            if (rawPassword && rawPassword.length < 6) {
                return NextResponse.json(
                    { error: "La contraseña debe tener al menos 6 caracteres." },
                    { status: 400 }
                );
            }
            isNewUser = true;
            const chosenPassword = rawPassword || "123456";
            autoLoginPassword = chosenPassword;
            const hashedPassword = await bcrypt.hash(chosenPassword, 10);
            user = await prisma.user.create({
                data: {
                    email: rawEmail,
                    name: rawName || rawEmail.split("@")[0],
                    password: hashedPassword,
                },
            });
        }

        const bots = await prisma.botProduct.findMany({
            where: { id: { in: DEMO_BOT_IDS }, status: "ACTIVE" },
        });

        if (!bots.length) {
            return NextResponse.json(
                { error: "Nuestros bots se encuentran temporalmente en mantenimiento técnico y auditoría. Volveremos a abrir las descargas muy pronto." },
                { status: 503 }
            );
        }

        const isEternalUser = ["user@example.com", "viajaconsakura"].some((e) =>
            rawEmail.includes(e.toLowerCase())
        );

        const activatedLicenses: Array<{
            botId: string;
            botName: string;
            licenseKey: string;
            ex5FilePath: string | null;
            pdfFilePath: string | null;
            alreadyExisted: boolean;
            expiresAt: string | null;
        }> = [];

        for (const bot of bots) {
            let purchase = await prisma.purchase.findFirst({
                where: {
                    userId: user.id,
                    botProductId: bot.id,
                },
                orderBy: { createdAt: "desc" },
            });

            let alreadyExisted = false;

            if (purchase) {
                alreadyExisted = true;
            } else {
                const expiresAt = new Date();
                if (isEternalUser) {
                    expiresAt.setFullYear(expiresAt.getFullYear() + 100);
                } else {
                    expiresAt.setDate(expiresAt.getDate() + 30);
                }

                purchase = await prisma.purchase.create({
                    data: {
                        userId: user.id,
                        botProductId: bot.id,
                        productKey: bot.productKey || "XAU-DEMO",
                        amount: 0,
                        status: "TRIAL",
                        expiresAt,
                    },
                });

                try {
                    await sendWelcomeEmail(user.email, purchase.id, bot.name, purchase.id);
                } catch (emailErr) {
                    console.error("Error enviando email VIP demo:", emailErr);
                }
            }

            activatedLicenses.push({
                botId: bot.id,
                botName: bot.name,
                licenseKey: purchase.id,
                ex5FilePath: bot.ex5FilePath,
                pdfFilePath: bot.pdfFilePath || "/uploads/Manual_Maiko_Pro_Gold.pdf",
                alreadyExisted,
                expiresAt: purchase.expiresAt ? purchase.expiresAt.toISOString() : null,
            });
        }

        return NextResponse.json({
            success: true,
            isNewUser,
            message: "¡Pase VIP activado! Ya tienes tus 2 bots Demo listos durante 7 días.",
            licenses: activatedLicenses,
            autoLogin: autoLoginPassword
                ? { email: user.email, password: autoLoginPassword }
                : null,
        });
    } catch (error) {
        console.error("Error en /api/demo-vip:", error);
        return NextResponse.json(
            {
                error: "Error activando tu pase VIP gratuito. Inténtalo de nuevo.",
                details: error instanceof Error ? error.message : String(error),
            },
            { status: 500 }
        );
    }
}
