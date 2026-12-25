
"use client";

import { motion, useReducedMotion } from "framer-motion";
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
    const prefersReducedMotion = useReducedMotion();
    const reduceMotion = Boolean(prefersReducedMotion);

    const revealLeft = {
        hidden: {
            opacity: 0,
            x: reduceMotion ? 0 : -35,
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: reduceMotion ? 0 : 0.8,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    const revealRight = {
        hidden: {
            opacity: 0,
            x: reduceMotion ? 0 : 35,
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: reduceMotion ? 0 : 0.8,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    const stagger = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: reduceMotion ? 0 : 0.12,
            },
        },
    };

    const itemReveal = {
        hidden: {
            opacity: 0,
            y: reduceMotion ? 0 : 15,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: reduceMotion ? 0 : 0.5,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    return (
        <section className="relative overflow-hidden bg-[#F5F4EF] py-16 md:py-20 lg:py-24">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">

                    {/* LEFT: CONSTRUCTION IMAGE */}
                    <motion.div
                        variants={revealLeft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="relative lg:col-span-7"
                    >
                        <div className="relative aspect-[4/3] min-h-[320px] w-full overflow-hidden">
                            <motion.div
                                initial={
                                    reduceMotion ? false : { scale: 1.08 }
                                }
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 1.2,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src="/images/about.jpg"
                                    alt="Thermo Expert construction team working on a building project"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 58vw"
                                    className="object-cover"
                                />
                            </motion.div>
                        </div>

                        {/* GOLD PROJECT HIGHLIGHT */}
                        <motion.div
                            initial={
                                reduceMotion
                                    ? false
                                    : { opacity: 0, y: 20 }
                            }
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: reduceMotion ? 0 : 0.35,
                            }}
                            className="absolute bottom-0 right-0 min-w-[145px] bg-[#E5AD45] p-5 text-white sm:min-w-[190px] sm:p-7 md:p-8"
                        >
                            <p className="font-heading text-3xl font-bold leading-none sm:text-4xl md:text-5xl">
                                200+
                            </p>

                            <p className="mt-2 text-xs leading-relaxed sm:text-sm">
                                Completed
                                <br />
                                Projects
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT: COMPANY STRENGTHS */}
                    <motion.div
                        variants={revealRight}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="lg:col-span-5"
                    >
                        {/* SECTION LABEL */}
                        <div className="mb-4 flex items-center gap-3">
                            <span className="h-[3px] w-8 bg-[#D8A743]" />

                            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#9B7835] md:text-xs">
                                WHY CHOOSE US
                            </p>
                        </div>

                        {/* HEADING */}
                        <h2 className="mb-5 font-heading text-3xl font-bold uppercase leading-[1.08] tracking-[-0.035em] text-[#171D25] sm:text-4xl lg:text-[2.5rem]">
                            THE CREW THAT POURS THE FOUNDATIONS, IS THE CREW THAT HANDS YOU THE KEYS
                        </h2>

                        {/* INTRODUCTION */}
                        <p className="mb-6 text-sm leading-[1.8] text-[#62676D] md:text-base">
                            At Thermo Expert, we are committed to quality,
                            safety and timely delivery. Our skilled team
                            ensures every project meets professional
                            standards and your expectations.
                        </p>

                        {/* REASONS */}
                        <motion.div
                            variants={stagger}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            className="mb-8 space-y-3"
                        >
                            {reasons.map((reason) => (
                                <motion.div
                                    key={reason}
                                    variants={itemReveal}
                                    className="flex items-center gap-3"
                                >
                                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-sm bg-[#E5AD45]/20 text-[#A77A25]">
                                        <CheckCircle2
                                            size={14}
                                            strokeWidth={2.5}
                                        />
                                    </span>

                                    <p className="text-xs font-semibold text-[#343A42] sm:text-sm">
                                        {reason}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* COMPANY STATISTICS */}
                        <motion.div
                            variants={stagger}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            className="grid grid-cols-4 gap-2 border-t border-[#DCD9D0] pt-5"
                        >
                            {companyStats.map((stat) => (
                                <motion.div
                                    key={stat.label}
                                    variants={itemReveal}
                                    className="text-center"
                                >
                                    <p className="font-heading text-xl font-bold leading-none text-[#171D25] sm:text-2xl lg:text-3xl">
                                        {stat.value}
                                    </p>

                                    <p className="mt-2 text-[9px] leading-tight text-[#777F89] sm:text-[10px]">
                                        {stat.label}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
