
export interface Project {
    slug: string;
    number: string;
    title: string;
    category: string;
    categories?: string[];
    location: string;
    year: string;
    image: string;
    gallery: string[];
    description: string;
    overview: string;
    scope: string[];
}

export const projects: Project[] = [
    {
        slug: "house-renovation",
        number: "001",
        title: "House Renovation",
        category: "Renovation",
        categories: ["Residential", "Renovation"],
        location: "Nairobi, Kenya",
        year: "2026",

        image: "/images/projects/2.jpeg",

        // All 22 images in a mixed display order
        gallery: [
            "/images/projects/14.jpeg",
            "/images/projects/3.jpeg",
            "/images/projects/21.jpeg",
            "/images/projects/7.jpeg",
            "/images/projects/1.jpeg",
            "/images/projects/18.jpeg",
            "/images/projects/5.jpeg",
            "/images/projects/12.jpeg",
            "/images/projects/22.jpeg",
            "/images/projects/9.jpeg",
            "/images/projects/16.jpeg",
            "/images/projects/4.jpeg",
            "/images/projects/20.jpeg",
            "/images/projects/2.jpeg",
            "/images/projects/11.jpeg",
            "/images/projects/6.jpeg",
            "/images/projects/19.jpeg",
            "/images/projects/8.jpeg",
            "/images/projects/15.jpeg",
            "/images/projects/10.jpeg",
            "/images/projects/17.jpeg",
            "/images/projects/13.jpeg",
        ],

        description:
            "A residential renovation project covering structural upgrades, finishing works and improved living spaces.",

        overview:
            "This renovation project focused on transforming an existing residential building — improving structural condition, interior finishes and overall functionality while preserving the character of the original home.",

        scope: [
            "Structural Assessment",
            "Renovation & Reconfiguration",
            "Finishing & Interior Works",
            "Site Supervision & Handover",
        ],
    },
];
