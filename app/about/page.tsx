
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const qualities = [
    {
        number: "01",
        title: "Quality Workmanship",
        description:
            "We pay attention to the details that make a finished building feel solid, considered and properly completed.",
    },
    {
        number: "02",
        title: "Reliable Execution",
        description:
            "We approach construction projects with organization, communication and a clear focus on getting the work done properly.",
    },
    {
        number: "03",
        title: "Attention to Detail",
        description:
            "From the early stages of construction through finishing, we keep quality and detail at the center of the work.",
    },
    {
        number: "04",
        title: "Built for the Future",
        description:
            "Our goal is to deliver spaces that serve their purpose today while remaining valuable for years to come.",
    },
];

const sectionLabel =
    "text-xs font-semibold uppercase tracking-[0.18em] text-[#B9852F]";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#F8F8F6] text-[#17243A]">

            {/* HERO: IMAGE AND TEXT SIDE BY SIDE */}
            <section className="px-6 pb-16 pt-32 md:pb-24 md:pt-36 lg:px-12">
                <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2 lg:gap-16">

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="relative aspect-[4/3] overflow-hidden"
                    >
                        <Image
                            src="/images/about-2.png"
                            alt="Thermo Expert construction project"
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E3D]/50 to-transparent" />

                        <div className="absolute bottom-5 left-5">
                            <p className="text-[10px] font-semibold tracking-[0.2em] text-white md:text-xs">
                                CONSTRUCTION • QUALITY • DELIVERY
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="lg:py-8"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-px w-8 bg-[#E5AD45]" />
                            <p className={sectionLabel}>
                                ABOUT THERMO EXPERT
                            </p>
                        </div>

                        <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                            BUILT WITH
                            <br />
                            <span className="text-[#B9852F]">PURPOSE.</span>
                        </h1>

                        <p className="mt-7 max-w-xl text-sm leading-7 text-[#17243A]/70 md:text-base">
                            Thermo Expert Construction Company Ltd is a
                            construction contractor focused on delivering
                            quality building works for residential,
                            commercial and development projects.
                        </p>

                        <div className="mt-8 h-px w-full max-w-sm bg-[#17243A]/10" />
                    </motion.div>
                </div>
            </section>

            {/* WHO WE ARE */}
            <section className="px-6 py-16 md:py-24 lg:px-12">
                <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-8 border-b border-[#17243A]/10 pb-16 md:gap-12 md:pb-20 lg:grid-cols-12 lg:gap-16">

                    <motion.div
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-5"
                    >
                        <p className={`${sectionLabel} mb-4`}>
                            WHO WE ARE
                        </p>

                        <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                            We build spaces
                            <br />
                            <span className="text-[#B9852F]">
                                made to last.
                            </span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-5 lg:col-span-6 lg:col-start-7"
                    >
                        <p className="text-sm leading-7 text-[#17243A]/80 md:text-base">
                            At Thermo Expert Construction Company Ltd, our
                            focus is simple: delivering quality construction
                            work with care, reliability and attention to
                            detail.
                        </p>

                        <p className="text-sm leading-7 text-[#17243A]/65 md:text-base">
                            From new buildings to renovations and other
                            construction works, we approach every project
                            with a commitment to good workmanship and
                            dependable execution.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* WHAT WE DO */}
            <section className="px-6 pb-16 md:pb-24 lg:px-12">
                <div className="mx-auto max-w-[1440px]">

                    <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
                        <div>
                            <p className={`${sectionLabel} mb-4`}>
                                WHAT WE DO
                            </p>

                            <h2 className="max-w-2xl font-heading text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                                CONSTRUCTION
                                <br />
                                <span className="text-[#B9852F]">
                                    THAT MOVES FORWARD.
                                </span>
                            </h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {qualities.map((quality, index) => (
                            <motion.div
                                key={quality.number}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.08,
                                }}
                                className="border border-[#17243A]/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-md md:p-9"
                            >
                                <span className="text-xs font-semibold tracking-widest text-[#B9852F]">
                                    {quality.number}
                                </span>

                                <h3 className="mb-3 mt-6 font-heading text-xl font-semibold text-[#17243A] md:text-2xl">
                                    {quality.title}
                                </h3>

                                <p className="max-w-md text-sm leading-7 text-[#17243A]/65">
                                    {quality.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* OUR APPROACH */}
            <section className="relative overflow-hidden bg-[#0A1E3D] px-6 py-16 text-white md:py-24 lg:px-12">
                <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-2">

                    <div>
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5AD45]">
                            OUR APPROACH
                        </p>

                        <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-5xl">
                            FROM FOUNDATION
                            <br />
                            <span className="text-[#E5AD45]">TO FINISH.</span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-sm leading-7 text-white/65 md:text-base lg:ml-auto">
                        We believe every successful project needs a clear
                        process, good coordination and attention to quality
                        at every stage.
                    </p>
                </div>

                <div className="pointer-events-none absolute -bottom-20 -right-10 select-none font-heading text-[12rem] font-bold leading-none text-white/[0.035] md:text-[18rem]">
                    BUILD
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 py-16 md:py-24 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 bg-[#0A1E3D] p-8 text-white md:p-12 lg:flex-row lg:items-center lg:p-16"
                >
                    <div className="max-w-2xl">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5AD45]">
                            START A PROJECT
                        </p>

                        <h2 className="font-heading text-3xl font-semibold leading-tight md:text-4xl">
                            HAVE A PROJECT
                            <br />
                            <span className="text-[#E5AD45]">IN MIND?</span>
                        </h2>

                        <p className="mt-5 max-w-lg text-sm leading-7 text-white/65">
                            Talk to Thermo Expert Construction Company Ltd
                            about your next construction project.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="group inline-flex shrink-0 items-center gap-4 bg-[#E5AD45] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#0A1E3D] transition-colors duration-300 hover:bg-white"
                    >
                        GET IN TOUCH
                        <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </motion.div>
            </section>
        </main>
    );
}
