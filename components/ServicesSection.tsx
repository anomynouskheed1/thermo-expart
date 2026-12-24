
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";

const featuredServiceSlugs = [
    "residential-construction",
    "commercial-construction",
    "renovation-remodeling",
    "general-construction-works",
];

const cardDescriptions: Record<string, string> = {
    "residential-construction": "Build your dream home.",
    "commercial-construction": "Grow your business.",
    "renovation-remodeling": "Upgrade your space.",
    "general-construction-works": "Build with confidence.",
};

const featuredServices = featuredServiceSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));

export default function ServicesSection() {
    return (
        <section className="relative bg-[#F5F4EF] py-16 md:py-20 lg:py-24 overflow-hidden">

            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* SECTION INTRODUCTION */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.65 }}
                    className="max-w-3xl mb-10 md:mb-12"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <span className="w-9 h-[3px] bg-[#D8A743]" />

                        <p className="text-[#9B7835] text-[10px] md:text-xs font-bold tracking-[0.17em] uppercase">
                            OUR SERVICES
                        </p>
                    </div>

                    <h2 className="font-heading font-bold text-[#171D25] text-3xl sm:text-4xl lg:text-[2.8rem] leading-[1.08] tracking-[-0.035em] uppercase mb-4">
                        ONE CONTRACTOR, FROM FOOTING TO FINAL PUNCH LIST
                    </h2>

                    <p className="text-[#62676D] text-sm md:text-base leading-[1.75] max-w-2xl">
                        We provide end-to-end construction services with
                        uncompromising quality and professionalism. Whether
                        it's a home, office or commercial project, we are here
                        to build it right.
                    </p>
                </motion.div>

                {/* FOUR SERVICE CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">

                    {featuredServices.map((service, index) => (
                        <motion.div
                            key={service.slug}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{
                                duration: 0.55,
                                delay: index * 0.1,
                            }}
                            className="h-full"
                        >
                            <Link
                                href={`/services/${service.slug}`}
                                className="group flex flex-col h-full bg-white border border-[#E8E6E0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden rounded-sm"
                            >

                                {/* SERVICE IMAGE */}
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8E8E5]">

                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />

                                </div>

                                {/* SERVICE DETAILS */}
                                <div className="flex flex-col flex-1 p-5 md:p-5 lg:p-4 xl:p-5">

                                    <h3 className="font-heading font-bold text-[#18202B] text-base md:text-lg leading-snug uppercase mb-2 group-hover:text-[#1E5FA8] transition-colors">
                                        {service.title}
                                    </h3>

                                    <p className="text-[#62676D] text-sm leading-relaxed mb-5">
                                        {cardDescriptions[service.slug]}
                                    </p>

                                    <div className="mt-auto flex items-center gap-2 text-[#18202B] text-xs font-bold group-hover:text-[#1E5FA8] transition-colors">

                                        Learn More

                                        <ArrowRight
                                            size={15}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />

                                    </div>

                                </div>

                            </Link>
                        </motion.div>
                    ))}

                </div>

            </div>

        </section>
    );
}
