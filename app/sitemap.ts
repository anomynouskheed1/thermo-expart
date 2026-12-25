
import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";

const BASE_URL = "https://thermo-expert.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages = [
        "",
        "/about",
        "/services",
        "/our-work",
        "/contact",
    ];

    const staticEntries: MetadataRoute.Sitemap = staticPages.map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: route === "" ? 1 : 0.8,
    }));

    const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
        url: `${BASE_URL}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${BASE_URL}/our-work/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
    }));

    return [
        ...staticEntries,
        ...serviceEntries,
        ...projectEntries,
    ];
}
