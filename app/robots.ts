
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/api/", "/admin/", "/dashboard/"],
        },
        sitemap: "https://thermo-expert.com/sitemap.xml",
        host: "https://thermo-expert.com",
    };
}
