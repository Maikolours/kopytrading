import { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/constants/articles";
import { prisma } from "@/lib/prisma";
import { ACADEMIA_MODULES } from "@/lib/academiaData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = "https://www.kopytrading.com";

    // Rutas estáticas públicas de alto valor editorial y herramientas
    const staticRoutes = [
        "",
        "/academia",
        "/bots",
        "/articulos",
        "/activos",
        "/calculadora-riesgo",
        "/como-funciona",
        "/instalar",
        "/sobre-nosotros",
        "/contacto",
        "/faq",
        "/resultados",
        "/legal/privacidad",
        "/legal/riesgo",
        "/legal/terminos",
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: (route === "" || route === "/academia" || route === "/articulos" ? "daily" : "weekly") as "daily" | "weekly",
        priority: route === "" ? 1 : route === "/academia" || route === "/articulos" ? 0.95 : 0.8,
    }));

    // Rutas dinámicas de lecciones públicas de la Academia (excluimos las VIP con candado)
    const academiaLessonRoutes: MetadataRoute.Sitemap = ACADEMIA_MODULES.flatMap((mod) =>
        mod.lessons
            .filter((lesson) => !lesson.isVip)
            .map((lesson) => ({
                url: `${baseUrl}/academia/leccion/${lesson.id}`,
                lastModified: new Date(),
                changeFrequency: "weekly" as const,
                priority: 0.85,
            }))
    );

    // Rutas dinámicas de artículos del blog (alto valor SEO y AdSense)
    const blogRoutes = ARTICLES.map((article) => ({
        url: `${baseUrl}/articulos/${article.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.85,
    }));

    // Solo incluimos bots con status ACTIVE (evitamos indexar páginas en mantenimiento/producción)
    let botRoutes: MetadataRoute.Sitemap = [];
    try {
        const activeBots = await prisma.botProduct.findMany({
            where: { isActive: true, status: "ACTIVE" },
            select: { id: true, updatedAt: true }
        });

        botRoutes = activeBots.map((bot) => ({
            url: `${baseUrl}/bots/${bot.id}`,
            lastModified: bot.updatedAt || new Date(),
            changeFrequency: "weekly" as const,
            priority: 0.85,
        }));
    } catch (error) {
        console.error("Error generating bot routes for sitemap:", error);
    }

    return [...staticRoutes, ...academiaLessonRoutes, ...blogRoutes, ...botRoutes];
}
