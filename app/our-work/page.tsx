
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

export default function OurWorkPage() {
    return (
        <main className="min-h-screen bg-[#F8F8F6] pb-24 pt-28 text-[#17243A] md:pt-32">

            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">

                {/* PAGE INTRODUCTION */}
                <section className="mb-14 border-b border-[#17243A]/10 pb-10 md:mb-16 md:pb-12">
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-8 bg-[#E5AD45]" />
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9852F]">
                            OUR WORK
                        </p>
                    </div>

                    <div className="grid items-end gap-6 lg:grid-cols-2">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]"
                        >
                            WHAT WE
                            <br />
                            <span className="text-[#B9852F]">BUILD.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="max-w-xl text-sm leading-7 text-[#17243A]/70 md:text-base lg:ml-auto"
                        >
                            Explore selected construction projects and the
                            work undertaken by Thermo Expert Construction
                            Company Ltd across different project categories.
                        </motion.p>
                    </div>
                </section>

                {/* PROJECT PORTFOLIO */}
                <section>
                    <div className="mb-8 flex items-center justify-between">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#17243A]/55">
                            PROJECT PORTFOLIO
                        </p>
                        <span className="ml-5 h-px flex-1 bg-[#17243A]/10" />
                    </div>

                    <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-12 lg:gap-8">
                        {projects.map((project, i) => {
                            const isEven = i % 2 === 0;
                            const colSpan = isEven
                                ? "md:col-span-7"
                                : "md:col-span-5";

                            const aspectRatio = isEven
                                ? "aspect-[4/3] lg:aspect-[16/11]"
                                : "aspect-[3/4] lg:aspect-[4/5]";

                            const topOffset =
                                isEven && i !== 0 ? "md:mt-16" : "";

                            return (
                                <motion.div
                                    key={project.slug}
                                    className={`${colSpan} ${topOffset}`}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{
                                        once: true,
                                        margin: "-50px",
                                    }}
                                    transition={{
                                        duration: 0.6,
                                        delay: i * 0.07,
                                    }}
                                >
                                    <Link
                                        href={`/our-work/${project.slug}`}
                                        className="group block"
                                    >
                                        {/* PROJECT IMAGE */}
                                        <div
                                            className={`relative ${aspectRatio} mb-5 overflow-hidden bg-[#E8E8E3]`}
                                        >
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                                                sizes="(max-width: 768px) 100vw, 60vw"
                                            />

                                            <div className="absolute inset-0 bg-[#0A1E3D]/10 transition-colors duration-500 group-hover:bg-[#0A1E3D]/20" />

                                            {/* PROJECT CATEGORY */}
                                            <div className="absolute left-4 top-4">
                                                <span className="border border-white/30 bg-[#0A1E3D]/80 px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
                                                    {project.category}
                                                </span>
                                            </div>

                                            {/* PROJECT YEAR */}
                                            <div className="absolute right-4 top-4">
                                                <span className="bg-white/90 px-3 py-2 text-[10px] font-semibold tracking-wider text-[#17243A] backdrop-blur-sm">
                                                    {project.year || "2026"}
                                                </span>
                                            </div>

                                            {/* VIEW PROJECT ICON */}
                                            <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-[#E5AD45] text-[#0A1E3D] transition-all duration-300 group-hover:bg-white">
                                                <ArrowUpRight
                                                    size={19}
                                                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                />
                                            </div>
                                        </div>

                                        {/* PROJECT DETAILS */}
                                        <div className="flex items-start justify-between gap-4 border-b border-[#17243A]/10 pb-5">
                                            <div>
                                                <h2 className="font-heading text-xl font-semibold tracking-tight text-[#17243A] transition-colors duration-300 group-hover:text-[#B9852F] md:text-2xl">
                                                    {project.title}
                                                </h2>

                                                <p className="mt-2 text-sm text-[#17243A]/55">
                                                    {project.location || " "}
                                                </p>
                                            </div>

                                            <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#17243A]/40">
                                                0{i + 1}
                                            </span>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

            </div>
        </main>
    );
}
