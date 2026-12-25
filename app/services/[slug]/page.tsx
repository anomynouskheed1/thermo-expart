
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import {
    CheckCircle2,
    ArrowLeft,
    ArrowRight,
    Layers,
} from "lucide-react";

interface PageProps {
    params: Promise<{ slug: string }>;
}

const BASE_URL = "https://thermo-expert.com";

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        return {
            title: "Service Not Found",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const title = `${service.title} in Nairobi, Kenya`;
    const description = `${service.tagline} Contact Thermo Expert Construction Company Ltd for professional ${service.title.toLowerCase()} services in Nairobi and across Kenya.`;

    return {
        title,
        description,
        alternates: {
            canonical: `/services/${service.slug}`,
        },
        openGraph: {
            title: `${service.title} | Thermo Expert Construction`,
            description,
            url: `${BASE_URL}/services/${service.slug}`,
            type: "website",
            images: [
                {
                    url: service.image,
                    width: 1200,
                    height: 630,
                    alt: `${service.title} - Thermo Expert Construction`,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [service.image],
        },
    };
}

export default async function ServiceDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#F8F8F6] text-[#17243A]">
            <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-28 md:pt-32 lg:px-12">

                <div className="mb-10">
                    <Link
                        href="/services"
                        className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#17243A]/60 transition-colors hover:text-[#B9852F]"
                    >
                        <ArrowLeft
                            size={16}
                            className="transition-transform group-hover:-translate-x-1"
                        />
                        All Services
                    </Link>
                </div>

                <section className="mb-16 grid items-center gap-10 md:mb-20 lg:grid-cols-2 lg:gap-16">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E8E3]">
                        <Image
                            src={service.image}
                            alt={`${service.title} by Thermo Expert Construction`}
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E3D]/40 to-transparent" />

                        <div className="absolute bottom-5 left-5">
                            <span className="bg-[#0A1E3D]/80 px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
                                Thermo Expert Construction
                            </span>
                        </div>
                    </div>

                    <div>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-8 bg-[#E5AD45]" />
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9852F]">
                                OUR SERVICES
                            </p>
                        </div>

                        <h1 className="mb-6 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[3.5rem]">
                            {service.title}
                        </h1>

                        <p className="max-w-xl text-sm leading-7 text-[#17243A]/70 md:text-base">
                            {service.tagline}
                        </p>

                        <div className="mt-8 h-px w-full max-w-sm bg-[#17243A]/10" />
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-8 border-t border-[#17243A]/10 py-14 md:py-16 lg:grid-cols-12 lg:gap-12">
                    <div className="space-y-5 lg:col-span-5">
                        <div className="mb-4 flex items-center gap-3">
                            <span className="h-px w-7 bg-[#E5AD45]" />
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9852F]">
                                THE SERVICE
                            </p>
                        </div>

                        <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
                            Scope &amp; Approach
                        </h2>

                        <p className="text-sm leading-7 text-[#17243A]/70 md:text-base">
                            {service.description}
                        </p>
                    </div>

                    <div className="border border-[#17243A]/10 bg-white p-7 md:p-9 lg:col-span-6 lg:col-start-7">
                        <div className="mb-7 flex items-center gap-3">
                            <Layers size={19} className="text-[#B9852F]" />
                            <h2 className="font-heading text-lg font-semibold text-[#17243A] md:text-xl">
                                What This Covers
                            </h2>
                        </div>

                        <ul className="space-y-5">
                            {service.features.map((feature, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-start gap-3 text-sm leading-6 text-[#17243A]/80 md:text-base"
                                >
                                    <CheckCircle2
                                        size={19}
                                        className="mt-0.5 shrink-0 text-[#B9852F]"
                                    />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="mt-8 bg-[#0A1E3D] p-8 text-white md:p-12 lg:p-14">
                    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5AD45]">
                                RELATED PROJECT
                            </p>

                            <h2 className="font-heading text-2xl font-semibold leading-tight md:text-3xl">
                                {service.relatedProjectTitle}
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-white/60">
                                Explore a related project from our work.
                            </p>
                        </div>

                        <Link
                            href={`/our-work/${service.relatedProjectSlug}`}
                            className="group inline-flex shrink-0 items-center gap-4 bg-[#E5AD45] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#0A1E3D] transition-colors duration-300 hover:bg-white"
                        >
                            VIEW CASE STUDY
                            <ArrowRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </section>

                <div className="mt-10">
                    <Link
                        href="/services"
                        className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#17243A]/60 transition-colors hover:text-[#B9852F]"
                    >
                        <ArrowLeft
                            size={15}
                            className="transition-transform group-hover:-translate-x-1"
                        />
                        Explore Other Services
                    </Link>
                </div>
            </div>
        </main>
    );
}
