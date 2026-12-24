
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function FinalCtaSection() {
    return (
        <section className="bg-[#F8F8F6] py-16 md:py-24">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 overflow-hidden lg:grid-cols-2"
                >
                    {/* Image */}
                    <div className="group relative min-h-[300px] overflow-hidden sm:min-h-[400px] lg:min-h-[480px]">
                        <Image
                            src="/images/projects/project-1.jpg"
                            alt="Construction project by Thermo Expert"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 border-[12px] border-white/10" />
                    </div>

                    {/* CTA Content */}
                    <div className="flex flex-col justify-center bg-[#0A1E3D] px-8 py-14 text-white sm:px-12 md:px-16 lg:px-14 xl:px-20">
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-px w-8 bg-[#E5AD45]" />
                            <p className="text-xs font-semibold tracking-[0.2em] text-[#E5AD45]">
                                LET&apos;S BUILD TOGETHER
                            </p>
                        </div>

                        <h2 className="font-heading text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl xl:text-6xl">
                            HAVE A
                            <br />
                            PROJECT IN
                            <br />
                            <span className="text-[#E5AD45]">MIND?</span>
                        </h2>

                        <p className="mt-7 max-w-md text-sm leading-7 text-white/70 md:text-base">
                            Tell us what you have in mind. Our team is ready to
                            discuss your requirements and help you take the
                            next step.
                        </p>

                        <div className="mt-9">
                            <Link
                                href="/contact"
                                className="group inline-flex items-center gap-4 bg-[#E5AD45] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#0A1E3D] transition-colors duration-300 hover:bg-white"
                            >
                                REQUEST A FIXED-PRICE QUOTE
                                <ArrowUpRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
