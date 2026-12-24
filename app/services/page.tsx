
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";

export default function ServicesPage() {
    return (
        <main className="relative min-h-screen overflow-hidden bg-[#F8F8F6] py-28 text-[#17243A] md:py-32">

            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#17243A06_1px,transparent_1px),linear-gradient(to_bottom,#17243A06_1px,transparent_1px)] bg-[size:4rem_4rem]" />

            <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">

                {/* PAGE INTRODUCTION */}
                <section className="mb-12 border-b border-[#17243A]/10 pb-10 md:mb-16 md:pb-12">
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-8 bg-[#E5AD45]" />
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9852F]">
                            OUR CAPABILITIES
                        </p>
                    </div>

                    <div className="grid items-end gap-6 lg:grid-cols-2">
                        <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                            OUR
                            <br />
                            <span className="text-[#B9852F]">SERVICES.</span>
                        </h1>

                        <p className="max-w-xl text-sm leading-7 text-[#17243A]/70 md:text-base lg:ml-auto">
                            Explore the construction services offered by
                            Thermo Expert Construction Company Ltd, covering
                            residential, commercial and other building
                            projects.
                        </p>
                    </div>
                </section>

                {/* SERVICES GRID */}
                <section>
                    <div className="mb-8 flex items-center justify-between">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#17243A]/55">
                            WHAT WE DO
                        </p>
                        <span className="h-px flex-1 ml-5 bg-[#17243A]/10" />
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((service, index) => (
                            <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="group flex flex-col overflow-hidden border border-[#17243A]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B9852F]/50 hover:shadow-lg"
                            >
                                {/* IMAGE */}
                                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8E8E3]">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />

                                    <div className="absolute inset-0 bg-[#0A1E3D]/10 transition-colors duration-500 group-hover:bg-transparent" />

                                    <div className="absolute left-4 top-4">
                                        <span className="border border-white/40 bg-[#0A1E3D]/80 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-white backdrop-blur-sm">
                                            0{index + 1}
                                        </span>
                                    </div>
                                </div>

                                {/* CONTENT */}
                                <div className="flex flex-grow flex-col justify-between p-6 md:p-7">
                                    <div>
                                        <h2 className="mb-3 font-heading text-xl font-semibold tracking-tight text-[#17243A] transition-colors duration-300 group-hover:text-[#B9852F] md:text-2xl">
                                            {service.title}
                                        </h2>

                                        <p className="line-clamp-3 text-sm leading-7 text-[#17243A]/65">
                                            {service.description}
                                        </p>
                                    </div>

                                    <div className="mt-7 flex items-center justify-between border-t border-[#17243A]/10 pt-5">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-[#17243A]/65 transition-colors group-hover:text-[#B9852F]">
                                            Explore service
                                        </span>

                                        <span className="flex h-9 w-9 items-center justify-center border border-[#17243A]/15 text-[#17243A] transition-all duration-300 group-hover:border-[#E5AD45] group-hover:bg-[#E5AD45]">
                                            <ArrowRight
                                                size={16}
                                                className="transition-transform duration-300 group-hover:translate-x-1"
                                            />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
}
