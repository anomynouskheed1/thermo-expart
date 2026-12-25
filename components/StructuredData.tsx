
import { services } from "@/lib/services";

const BASE_URL = "https://thermo-expert.com";

export default function StructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "GeneralContractor",
        "@id": `${BASE_URL}/#business`,
        name: "Thermo Expert Construction Company Ltd",
        url: BASE_URL,
        logo: `${BASE_URL}/images/logo.png`,
        image: `${BASE_URL}/images/logo.png`,
        description:
            "Thermo Expert Construction Company Ltd provides building construction, residential and commercial construction, renovation, and general construction services in Nairobi, Kenya.",
        telephone: "+254717803558",
        email: "eminencecleanin@gmail.com",
        address: {
            "@type": "PostalAddress",
            streetAddress:
                "Blessed House, 4th Floor, Suite No. 71, Thika Road, Opposite Garden City",
            addressLocality: "Nairobi",
            addressCountry: "KE",
        },
        areaServed: [
            {
                "@type": "City",
                name: "Nairobi",
            },
            {
                "@type": "Country",
                name: "Kenya",
            },
        ],
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Construction Services",
            itemListElement: services.map((service) => ({
                "@type": "OfferCatalog",
                name: service.title,
                url: `${BASE_URL}/services/${service.slug}`,
            })),
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
            }}
        />
    );
}
