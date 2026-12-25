
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Projects | Construction Portfolio in Kenya",
    description:
        "Explore construction and renovation project photographs from Thermo Expert Construction Company Ltd. View our residential building and renovation work in Kenya.",
    alternates: {
        canonical: "/our-work",
    },
    openGraph: {
        title: "Our Projects | Thermo Expert Construction",
        description:
            "Explore selected construction and renovation work by Thermo Expert Construction Company Ltd.",
        url: "https://thermo-expert.com/our-work",
        type: "website",
        images: [
            {
                url: "/images/projects/2.jpeg",
                alt: "Thermo Expert construction project",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Our Projects | Thermo Expert Construction",
        description:
            "Explore our construction and renovation project portfolio.",
        images: ["/images/projects/2.jpeg"],
    },
};

export default function OurWorkLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return children;
}
