
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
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

export default function ProjectsSection() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredProjects = useMemo(() => {
        if (activeFilter === "All") {
            return projects;
        }

        return projects.filter((project) => {
            const category = project.category.toLowerCase();

            if (activeFilter === "General") {
                return (
                    category.includes("general") ||
                    category.includes("building")
                );
            }

            return category.includes(activeFilter.toLowerCase());
        });
    }, [activeFilter]);

    const displayedProjects = filteredProjects.slice(0, 6);

    return (
        <section className="relative bg-[#F8F8F6] py-16 md:py-20 lg:py-24 overflow-hidden">

            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* SECTION INTRODUCTION */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 md:mb-10"
                >

                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-[3px] bg-[#D8A743]" />

                        <p className="text-[#9B7835] text-[10px] md:text-xs font-bold tracking-[0.17em] uppercase">
                            OUR PROJECTS
                        </p>
                    </div>

                    <h2 className="font-heading font-bold text-[#171D25] text-3xl sm:text-4xl lg:text-[2.8rem] leading-tight tracking-[-0.035em] uppercase">
                        RECENT PROJECTS ACROSS CENTRAL KENYA
                    </h2>

                    <p className="text-[#62676D] text-sm md:text-base mt-2">
                        A showcase of our quality work.
                    </p>

                </motion.div>

                {/* CATEGORY FILTERS */}
                <div className="flex flex-wrap items-center gap-2 mb-6 md:mb-7">

                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            aria-pressed={activeFilter === filter}
                            className={`px-4 py-2 text-[11px] sm:text-xs font-semibold transition-all duration-300 rounded-sm ${activeFilter === filter
                                    ? "bg-[#0A1E3D] text-white"
                                    : "bg-transparent text-[#4D535B] hover:bg-[#E9E9E5]"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}

                </div>

                {/* PROJECT GALLERY */}
                {displayedProjects.length > 0 ? (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">

                        {displayedProjects.map((project, index) => (
                            <motion.div
                                key={project.slug}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.07,
                                }}
                            >

                                <Link
                                    href={`/our-work/${project.slug}`}
                                    className="group relative block overflow-hidden bg-[#E8E8E5] rounded-sm"
                                >

                                    {/* PROJECT IMAGE */}
                                    <div className="relative aspect-[4/3] overflow-hidden">

                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />

                                        {/* HOVER OVERLAY */}
                                        <div className="absolute inset-0 bg-[#0A1E3D]/0 group-hover:bg-[#0A1E3D]/30 transition-colors duration-500" />

                                        {/* PROJECT DETAILS */}
                                        <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">

                                            <div>
                                                <p className="text-[#F3C66B] text-[10px] uppercase font-bold tracking-widest mb-1">
                                                    {project.category}
                                                </p>

                                                <h3 className="text-white font-heading font-semibold text-base md:text-lg">
                                                    {project.title}
                                                </h3>
                                            </div>

                                            <span className="w-9 h-9 shrink-0 flex items-center justify-center bg-[#E5AD45] text-[#0A1E3D] rounded-sm">
                                                <ArrowUpRight size={19} />
                                            </span>

                                        </div>

                                    </div>

                                </Link>

                            </motion.div>
                        ))}

                    </div>

                ) : (

                    <div className="py-16 text-center bg-white border border-[#E8E6E0]">
                        <p className="text-[#62676D] text-sm">
                            No projects found in this category yet.
                        </p>
                    </div>

                )}

                {/* VIEW ALL PROJECTS */}
                <div className="mt-9 flex justify-center">

                    <Link
                        href="/our-work"
                        className="inline-flex items-center gap-3 bg-[#0A1E3D] hover:bg-[#1E5FA8] text-white px-6 py-3.5 text-xs font-bold tracking-wide transition-colors duration-300 rounded-sm"
                    >
                        VIEW ALL PROJECTS
                        <ArrowUpRight size={16} />
                    </Link>

                </div>

            </div>

        </section>
    );
}
