
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | Construction Company in Nairobi",
    description:
        "Contact Thermo Expert Construction Company Ltd for building construction, residential and commercial projects, renovations and general construction services in Nairobi, Kenya.",
    alternates: {
        canonical: "/contact",
    },
    openGraph: {
        title: "Contact Thermo Expert Construction Company Ltd",
        description:
            "Get in touch with our team to discuss your construction project, renovation or building requirements in Nairobi, Kenya.",
        url: "https://thermo-expert.com/contact",
        type: "website",
        images: [
            {
                url: "/images/about-2.png",
                alt: "Thermo Expert Construction Company",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Contact Thermo Expert Construction",
        description:
            "Talk to our team about your next construction project.",
        images: ["/images/about-2.png"],
    },
};

export default function ContactLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return children;
}
