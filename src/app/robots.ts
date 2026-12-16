import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: [
                "/api/",
                "/admin/",
                "/dashboard/",
                "/login/",
                "/checkout/",
                "/uploads/",
                "/demo-vip/",
                "/vip/",
                "/download/",
                "/lanzamiento/",
            ],
        },
        sitemap: "https://www.kopytrading.com/sitemap.xml",
    };
}
