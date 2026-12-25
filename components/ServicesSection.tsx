
"use client";

import { motion, useReducedMotion } from "framer-motion";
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
    const prefersReducedMotion = useReducedMotion();
    const reduceMotion = Boolean(prefersReducedMotion);

    const reveal = {
        hidden: {
            opacity: 0,
            y: reduceMotion ? 0 : 28,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: reduceMotion ? 0 : 0.7,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    const stagger = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: reduceMotion ? 0 : 0.13,
            },
        },
    };

    return (
        <section className="relative overflow-hidden bg-[#F5F4EF] py-16 md:py-20 lg:py-24">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* SECTION INTRODUCTION */}
                <motion.div
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    className="mb-10 max-w-3xl md:mb-12"
                >
                    <div className="mb-4 flex items-center gap-3">
                        <span className="h-[3px] w-9 bg-[#D8A743]" />

                        <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#9B7835] md:text-xs">
                            OUR SERVICES
                        </p>
                    </div>

                    <h2 className="mb-4 font-heading text-3xl font-bold uppercase leading-[1.08] tracking-[-0.035em] text-[#171D25] sm:text-4xl lg:text-[2.8rem]">
                        ONE CONTRACTOR, FROM FOOTING TO FINAL PUNCH LIST
                    </h2>

                    <p className="max-w-2xl text-sm leading-[1.75] text-[#62676D] md:text-base">
                        We provide end-to-end construction services with
                        uncompromising quality and professionalism. Whether
                        it's a home, office or commercial project, we are here
                        to build it right.
                    </p>
                </motion.div>

                {/* FOUR SERVICE CARDS */}
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
                >
                    {featuredServices.map((service) => (
                        <motion.div
                            key={service.slug}
                            variants={reveal}
                            className="h-full"
                        >
                            <Link
                                href={`/services/${service.slug}`}
                                className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#E8E6E0] bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
                            >
                                {/* SERVICE IMAGE */}
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8E8E5]">
                                    <motion.div
                                        initial={
                                            reduceMotion
                                                ? false
                                                : { scale: 1.08 }
                                        }
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 1,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="absolute inset-0"
                                    >
                                        <Image
                                            src={service.image}
                                            alt={service.title}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />
                                    </motion.div>
                                </div>

                                {/* SERVICE DETAILS */}
                                <div className="flex flex-1 flex-col p-5 md:p-5 lg:p-4 xl:p-5">
                                    <h3 className="mb-2 font-heading text-base font-bold uppercase leading-snug text-[#18202B] transition-colors duration-300 group-hover:text-[#1E5FA8] md:text-lg">
                                        {service.title}
                                    </h3>

                                    <p className="mb-5 text-sm leading-relaxed text-[#62676D]">
                                        {cardDescriptions[service.slug]}
                                    </p>

                                    <div className="mt-auto flex items-center gap-2 text-xs font-bold text-[#18202B] transition-colors duration-300 group-hover:text-[#1E5FA8]">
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
                </motion.div>

            </div>
        </section>
    );
}
