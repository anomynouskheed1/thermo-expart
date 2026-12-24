
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import {
    ArrowLeft,
    ArrowRight,
    MapPin,
    Layers,
    CheckCircle2,
    Calendar,
} from "lucide-react";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#F8F8F6] pb-24 pt-28 text-[#17243A] md:pt-32">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">

                {/* BACK LINK */}
                <div className="mb-10">
                    <Link
                        href="/our-work"
                        className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#17243A]/60 transition-colors hover:text-[#B9852F]"
                    >
                        <ArrowLeft
                            size={16}
                            className="transition-transform group-hover:-translate-x-1"
                        />
                        Back to our work
                    </Link>
                </div>

                {/* PROJECT INTRODUCTION */}
                <section className="mb-12 border-b border-[#17243A]/10 pb-10 md:mb-14 md:pb-12">
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-8 bg-[#E5AD45]" />
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9852F]">
                            PROJECT / {project.category}
                        </p>
                    </div>

                    <div className="grid items-end gap-7 lg:grid-cols-2">
                        <h1 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[3.5rem]">
                            {project.title}
                        </h1>

                        <p className="max-w-xl text-sm leading-7 text-[#17243A]/70 md:text-base lg:ml-auto">
                            {project.description}
                        </p>
                    </div>
                </section>

                {/* PROJECT INFORMATION */}
                <section className="mb-14 grid grid-cols-2 gap-7 border-b border-[#17243A]/10 pb-10 md:grid-cols-4 md:gap-6">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-[#B9852F]">
                            <MapPin size={16} />
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#17243A]/55">
                                Location
                            </span>
                        </div>
                        <p className="text-sm font-semibold text-[#17243A] md:text-base">
                            {project.location || "Not specified"}
                        </p>
                    </div>

                    <div>
                        <div className="mb-3 flex items-center gap-2 text-[#B9852F]">
                            <Layers size={16} />
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#17243A]/55">
                                Project Type
                            </span>
                        </div>
                        <p className="text-sm font-semibold text-[#17243A] md:text-base">
                            {project.category}
                        </p>
                    </div>

                    <div>
                        <div className="mb-3 flex items-center gap-2 text-[#B9852F]">
                            <CheckCircle2 size={16} />
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#17243A]/55">
                                Status
                            </span>
                        </div>
                        <p className="text-sm font-semibold text-[#B9852F] md:text-base">
                            Completed
                        </p>
                    </div>

                    <div>
                        <div className="mb-3 flex items-center gap-2 text-[#B9852F]">
                            <Calendar size={16} />
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#17243A]/55">
                                Timeline
                            </span>
                        </div>
                        <p className="text-sm font-semibold text-[#17243A] md:text-base">
                            {project.year || "2026"}
                        </p>
                    </div>
                </section>

                {/* MAIN PROJECT IMAGE */}
                <section className="mb-16 md:mb-20">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E8E8E3] md:aspect-[21/9]">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            priority
                            className="object-cover"
                            sizes="100vw"
                        />
                    </div>
                </section>

                {/* PROJECT OVERVIEW AND GALLERY */}
                <section className="mb-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">

                    {/* PROJECT OVERVIEW */}
                    <div className="lg:col-span-5">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-7 bg-[#E5AD45]" />
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9852F]">
                                PROJECT DETAILS
                            </p>
                        </div>

                        <h2 className="mb-5 font-heading text-2xl font-semibold tracking-tight md:text-3xl">
                            Scope &amp; Execution
                        </h2>

                        <p className="text-sm leading-7 text-[#17243A]/70 md:text-base">
                            {project.overview}
                        </p>

                        <div className="mt-8 border-t border-[#17243A]/10 pt-6">
                            <h3 className="mb-5 text-xs font-semibold uppercase tracking-wider text-[#17243A]">
                                Work Included
                            </h3>

                            <ul className="space-y-4">
                                {project.scope.map((item, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-3 text-sm leading-6 text-[#17243A]/75"
                                    >
                                        <CheckCircle2
                                            size={17}
                                            className="mt-0.5 shrink-0 text-[#B9852F]"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* PROJECT GALLERY */}
                    <div className="lg:col-span-7">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="font-heading text-xl font-semibold text-[#17243A] md:text-2xl">
                                Project Gallery
                            </h2>
                            <span className="text-xs uppercase tracking-wider text-[#17243A]/45">
                                Project Images
                            </span>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {project.gallery.map((img, idx) => (
                                <div
                                    key={idx}
                                    className="relative aspect-[4/3] overflow-hidden bg-[#E8E8E3]"
                                >
                                    <Image
                                        src={img}
                                        alt={`${project.title} detail view ${idx + 1}`}
                                        fill
                                        className="object-cover transition-transform duration-500 hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 35vw"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PROJECT CTA */}
                <section className="bg-[#0A1E3D] p-8 text-white md:p-12 lg:p-14">
                    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5AD45]">
                                START YOUR PROJECT
                            </p>

                            <h2 className="font-heading text-2xl font-semibold leading-tight md:text-3xl">
                                READY TO START YOUR BUILD?
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-white/65">
                                Let&apos;s discuss how Thermo Expert can
                                support your upcoming construction project.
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
                    </div>
                </section>

            </div>
        </main>
    );
}
