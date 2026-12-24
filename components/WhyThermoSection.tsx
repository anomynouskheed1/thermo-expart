
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const reasons = [
    "Experienced & Skilled Team",
    "On-Time Project Delivery",
    "Quality Workmanship",
    "Affordable & Transparent Pricing",
];

const companyStats = [
    { value: "200+", label: "Projects" },
    { value: "13+", label: "Years Experience" },
    { value: "42", label: "Team Members" },
    { value: "63%", label: "Repeat Clients" },
];

export default function WhyThermoSection() {
    return (
        <section className="relative bg-[#F5F4EF] py-16 md:py-20 lg:py-24 overflow-hidden">

            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

                    {/* LEFT: CONSTRUCTION IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                        className="relative lg:col-span-7"
                    >
                        <div className="relative w-full aspect-[4/3] min-h-[320px] overflow-hidden">

                            <Image
                                src="/images/about.jpg"
                                alt="Thermo Expert construction team working on a building project"
                                fill
                                sizes="(max-width: 1024px) 100vw, 58vw"
                                className="object-cover"
                            />

                        </div>

                        {/* GOLD PROJECT HIGHLIGHT */}
                        <div className="absolute bottom-0 right-0 bg-[#E5AD45] text-white p-5 sm:p-7 md:p-8 min-w-[145px] sm:min-w-[190px]">

                            <p className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl leading-none">
                                200+
                            </p>

                            <p className="text-xs sm:text-sm mt-2 leading-relaxed">
                                Completed
                                <br />
                                Projects
                            </p>

                        </div>
                    </motion.div>

                    {/* RIGHT: COMPANY STRENGTHS */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="lg:col-span-5"
                    >

                        {/* SECTION LABEL */}
                        <div className="flex items-center gap-3 mb-4">

                            <span className="w-8 h-[3px] bg-[#D8A743]" />

                            <p className="text-[#9B7835] text-[10px] md:text-xs font-bold tracking-[0.17em] uppercase">
                                WHY CHOOSE US
                            </p>

                        </div>

                        {/* HEADING */}
                        <h2 className="font-heading font-bold text-[#171D25] text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.08] tracking-[-0.035em] uppercase mb-5">
                            THE CREW THAT POURS THE FOUNDATIONS, IS THE CREW THAT HANDS YOU THE KEYS
                        </h2>

                        {/* INTRODUCTION */}
                        <p className="text-[#62676D] text-sm md:text-base leading-[1.8] mb-6">
                            At Thermo Expert, we are committed to quality,
                            safety and timely delivery. Our skilled team
                            ensures every project meets professional
                            standards and your expectations.
                        </p>

                        {/* REASONS */}
                        <div className="space-y-3 mb-8">

                            {reasons.map((reason, index) => (
                                <motion.div
                                    key={reason}
                                    initial={{ opacity: 0, x: 12 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.08,
                                    }}
                                    className="flex items-center gap-3"
                                >

                                    <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center bg-[#E5AD45]/20 text-[#A77A25] rounded-sm">
                                        <CheckCircle2 size={14} strokeWidth={2.5} />
                                    </span>

                                    <p className="text-[#343A42] text-xs sm:text-sm font-semibold">
                                        {reason}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                        {/* COMPANY STATISTICS */}
                        <div className="grid grid-cols-4 border-t border-[#DCD9D0] pt-5 gap-2">

                            {companyStats.map((stat) => (
                                <div key={stat.label} className="text-center">

                                    <p className="font-heading font-bold text-[#171D25] text-xl sm:text-2xl lg:text-3xl leading-none">
                                        {stat.value}
                                    </p>

                                    <p className="text-[#777F89] text-[9px] sm:text-[10px] leading-tight mt-2">
                                        {stat.label}
                                    </p>

                                </div>
                            ))}

                        </div>

                    </motion.div>

                </div>

            </div>

        </section>
    );
}
