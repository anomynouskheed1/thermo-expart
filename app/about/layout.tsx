
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Construction Company in Nairobi",
    description:
        "Learn about Thermo Expert Construction Company Ltd, a Nairobi-based construction contractor focused on quality workmanship, building construction, renovations and reliable project delivery.",
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        title: "About Thermo Expert Construction Company Ltd",
        description:
            "Discover our approach to building construction, renovations and quality project delivery in Nairobi, Kenya.",
        url: "https://thermo-expert.com/about",
        type: "website",
        images: [
            {
                url: "/images/about-2.png",
                alt: "Thermo Expert Construction project",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "About Thermo Expert Construction",
        description:
            "Learn about our construction services, workmanship and approach in Nairobi, Kenya.",
        images: ["/images/about-2.png"],
    },
};

export default function AboutLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return children;
}
