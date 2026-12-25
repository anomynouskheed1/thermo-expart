
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

const filters = ["All", "Residential", "Renovation"];

const IMAGES_PER_PAGE = 6;

export default function OurWorkPage() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(0);

    const filteredImages = projects.flatMap((project) => {
        const matchesFilter =
            activeFilter === "All" ||
            project.categories?.includes(activeFilter) ||
            project.category.toLowerCase() === activeFilter.toLowerCase();

        if (!matchesFilter) return [];

        return project.gallery.map((image, index) => ({
            image,
            project,
            index,
        }));
    });

    const totalPages = Math.ceil(
        filteredImages.length / IMAGES_PER_PAGE
    );

    const currentImages = filteredImages.slice(
        currentPage * IMAGES_PER_PAGE,
        (currentPage + 1) * IMAGES_PER_PAGE
    );

    useEffect(() => {
        setCurrentPage(0);
    }, [activeFilter]);

    useEffect(() => {
        if (totalPages <= 1) return;

        const interval = setInterval(() => {
            setCurrentPage((previous) => (previous + 1) % totalPages);
        }, 6000);

        return () => clearInterval(interval);
    }, [totalPages]);

    const nextPage = () => {
        setCurrentPage((previous) =>
            totalPages ? (previous + 1) % totalPages : 0
        );
    };

    const previousPage = () => {
        setCurrentPage((previous) =>
            totalPages ? (previous - 1 + totalPages) % totalPages : 0
        );
    };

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

                {/* PORTFOLIO HEADER */}
                <section>
                    <div className="mb-7 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#17243A]/55">
                                PROJECT PORTFOLIO
                            </p>
                            <span className="hidden h-px w-12 bg-[#17243A]/10 sm:block" />
                        </div>

                        <p className="text-xs text-[#17243A]/45">
                            {filteredImages.length} photographs
                        </p>
                    </div>

                    {/* FILTERS */}
                    <div className="mb-9 flex flex-wrap gap-3">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`border px-5 py-3 text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 ${activeFilter === filter
                                        ? "border-[#0A1E3D] bg-[#0A1E3D] text-white"
                                        : "border-[#17243A]/15 bg-transparent text-[#17243A]/65 hover:border-[#B9852F] hover:text-[#B9852F]"
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    {/* IMAGE SLIDER */}
                    {currentImages.length > 0 ? (
                        <div className="overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`${activeFilter}-${currentPage}`}
                                    initial={{ opacity: 0, x: 45 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -45 }}
                                    transition={{
                                        duration: 0.45,
                                        ease: "easeInOut",
                                    }}
                                    className="grid grid-cols-1 items-start gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12"
                                >
                                    {currentImages.map((item, index) => (
                                        <motion.div
                                            key={`${item.project.slug}-${item.image}`}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                duration: 0.4,
                                                delay: index * 0.06,
                                            }}
                                        >
                                            <Link
                                                href={`/our-work/${item.project.slug}`}
                                                className="group block"
                                            >
                                                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E8E3]">
                                                    <Image
                                                        src={item.image}
                                                        alt={`${item.project.title} - project photograph ${item.index + 1}`}
                                                        fill
                                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                    />

                                                    <div className="absolute inset-0 bg-[#0A1E3D]/10 transition-colors duration-500 group-hover:bg-[#0A1E3D]/25" />

                                                    <div className="absolute left-4 top-4">
                                                        <span className="border border-white/30 bg-[#0A1E3D]/80 px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
                                                            {item.project.category}
                                                        </span>
                                                    </div>

                                                    <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-[#E5AD45] text-[#0A1E3D] transition-colors duration-300 group-hover:bg-white">
                                                        <ArrowUpRight size={19} />
                                                    </div>
                                                </div>

                                                <div className="mt-4 flex items-center justify-between gap-3 border-b border-[#17243A]/10 pb-4">
                                                    <div>
                                                        <h2 className="font-heading text-lg font-semibold tracking-tight transition-colors duration-300 group-hover:text-[#B9852F] md:text-xl">
                                                            {item.project.title}
                                                        </h2>
                                                        <p className="mt-1 text-xs text-[#17243A]/55">
                                                            {item.project.location}
                                                        </p>
                                                    </div>

                                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#17243A]/40">
                                                        VIEW
                                                    </span>
                                                </div>
                                            </Link>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    ) : (
                        <div className="py-20 text-center text-sm text-[#17243A]/55">
                            No projects found in this category.
                        </div>
                    )}

                    {/* SLIDER CONTROLS */}
                    {totalPages > 1 && (
                        <div className="mt-10 flex items-center justify-between border-t border-[#17243A]/10 pt-6">
                            <p className="text-xs text-[#17243A]/55">
                                Showing {currentPage * IMAGES_PER_PAGE + 1}–
                                {Math.min(
                                    (currentPage + 1) * IMAGES_PER_PAGE,
                                    filteredImages.length
                                )}{" "}
                                of {filteredImages.length}
                            </p>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={previousPage}
                                    aria-label="Previous projects"
                                    className="flex h-11 w-11 items-center justify-center border border-[#17243A]/20 transition-colors hover:border-[#B9852F] hover:text-[#B9852F]"
                                >
                                    <ArrowLeft size={18} />
                                </button>

                                <button
                                    onClick={nextPage}
                                    aria-label="Next projects"
                                    className="flex h-11 w-11 items-center justify-center bg-[#0A1E3D] text-white transition-colors hover:bg-[#B9852F]"
                                >
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
