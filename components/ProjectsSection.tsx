
"use client";

import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

const filters = [
    "All",
    "Residential",
    "Commercial",
    "Renovation",
    "General",
];

const IMAGES_PER_SLIDE = 6;
const SLIDE_INTERVAL = 5000;

export default function ProjectsSection() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const filteredImages = useMemo(() => {
        return projects.flatMap((project) => {
            const matchesFilter =
                activeFilter === "All" ||
                project.categories?.includes(activeFilter) ||
                project.category.toLowerCase().includes(activeFilter.toLowerCase()) ||
                (activeFilter === "General" &&
                    (project.category.toLowerCase().includes("building") ||
                        project.category.toLowerCase().includes("general")));

            if (!matchesFilter) return [];

            return project.gallery.map((image, index) => ({
                image,
                project,
                index,
            }));
        });
    }, [activeFilter]);

    const totalSlides = Math.ceil(
        filteredImages.length / IMAGES_PER_SLIDE
    );

    const displayedImages = filteredImages.slice(
        currentSlide * IMAGES_PER_SLIDE,
        (currentSlide + 1) * IMAGES_PER_SLIDE
    );

    // Reset slider when category changes
    useEffect(() => {
        setCurrentSlide(0);
    }, [activeFilter]);

    // AUTOMATIC SLIDE TIMER
    useEffect(() => {
        if (isPaused || totalSlides <= 1) return;

        const timer = setInterval(() => {
            setCurrentSlide((previous) => (previous + 1) % totalSlides);
        }, SLIDE_INTERVAL);

        return () => clearInterval(timer);
    }, [isPaused, totalSlides, activeFilter]);

    const changeFilter = (filter: string) => {
        setActiveFilter(filter);
        setCurrentSlide(0);
    };

    return (
        <section className="relative overflow-hidden bg-[#F8F8F6] py-16 md:py-20 lg:py-24">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* SECTION INTRODUCTION */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 md:mb-10"
                >
                    <div className="mb-3 flex items-center gap-3">
                        <span className="h-[3px] w-8 bg-[#D8A743]" />
                        <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#9B7835] md:text-xs">
                            OUR PROJECTS
                        </p>
                    </div>

                    <h2 className="font-heading text-3xl font-bold uppercase leading-tight tracking-[-0.035em] text-[#171D25] sm:text-4xl lg:text-[2.8rem]">
                        RECENT PROJECTS ACROSS CENTRAL KENYA
                    </h2>

                    <p className="mt-2 text-sm text-[#62676D] md:text-base">
                        A showcase of our quality work.
                    </p>
                </motion.div>

                {/* CATEGORY FILTERS */}
                <div className="mb-6 flex flex-wrap items-center gap-2 md:mb-7">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => changeFilter(filter)}
                            aria-pressed={activeFilter === filter}
                            className={`rounded-sm px-4 py-2 text-[11px] font-semibold transition-all duration-300 sm:text-xs ${activeFilter === filter
                                    ? "bg-[#0A1E3D] text-white"
                                    : "bg-transparent text-[#4D535B] hover:bg-[#E9E9E5]"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* AUTOMATIC PROJECT SLIDER */}
                {displayedImages.length > 0 ? (
                    <div
                        className="overflow-hidden"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                        onFocusCapture={() => setIsPaused(true)}
                        onBlurCapture={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) {
                                setIsPaused(false);
                            }
                        }}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={`${activeFilter}-${currentSlide}`}
                                initial={{ opacity: 0, x: 90 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -90 }}
                                transition={{
                                    duration: 0.65,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3"
                            >
                                {displayedImages.map((item, index) => (
                                    <motion.div
                                        key={item.image}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: index * 0.06,
                                        }}
                                    >
                                        <Link
                                            href={`/our-work/${item.project.slug}`}
                                            className="group relative block overflow-hidden rounded-sm bg-[#E8E8E5]"
                                        >
                                            <div className="relative aspect-[4/3] overflow-hidden">
                                                <Image
                                                    src={item.image}
                                                    alt={`${item.project.title} - project photograph ${item.index + 1}`}
                                                    fill
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                />

                                                <div className="absolute inset-0 bg-[#0A1E3D]/0 transition-colors duration-500 group-hover:bg-[#0A1E3D]/30" />

                                                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                                    <div>
                                                        <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#F3C66B]">
                                                            {item.project.category}
                                                        </p>

                                                        <h3 className="font-heading text-base font-semibold text-white md:text-lg">
                                                            {item.project.title}
                                                        </h3>
                                                    </div>

                                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#E5AD45] text-[#0A1E3D]">
                                                        <ArrowUpRight size={19} />
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                ) : (
                    <div className="border border-[#E8E6E0] bg-white py-16 text-center">
                        <p className="text-sm text-[#62676D]">
                            No projects found in this category yet.
                        </p>
                    </div>
                )}

                {/* SLIDE INDICATORS */}
                {totalSlides > 1 && (
                    <div className="mt-6 flex items-center justify-center gap-2">
                        {Array.from({ length: totalSlides }).map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                aria-label={`Show project slide ${index + 1}`}
                                aria-pressed={currentSlide === index}
                                onClick={() => setCurrentSlide(index)}
                                className={`h-1.5 rounded-full transition-all duration-300 ${currentSlide === index
                                        ? "w-8 bg-[#0A1E3D]"
                                        : "w-3 bg-[#17243A]/20 hover:bg-[#B9852F]"
                                    }`}
                            />
                        ))}
                    </div>
                )}

                {/* VIEW ALL PROJECTS */}
                <div className="mt-9 flex justify-center">
                    <Link
                        href="/our-work"
                        className="inline-flex items-center gap-3 rounded-sm bg-[#0A1E3D] px-6 py-3.5 text-xs font-bold tracking-wide text-white transition-colors duration-300 hover:bg-[#1E5FA8]"
                    >
                        VIEW ALL PROJECTS
                        <ArrowUpRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
