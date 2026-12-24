
"use client";

import Link from "next/link";
import Image from "next/image";
import {
    ArrowUpRight,
    MapPin,
    Phone,
    Mail,
} from "lucide-react";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Our Projects", href: "/our-work" },
    { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
    { label: "Building Construction", href: "/services/building-construction" },
    { label: "Residential Construction", href: "/services/residential-construction" },
    { label: "Commercial Construction", href: "/services/commercial-construction" },
    { label: "Renovation & Remodeling", href: "/services/renovation-remodeling" },
    { label: "General Construction Works", href: "/services/general-construction-works" },
];

export default function Footer() {
    return (
        <footer className="bg-[#0A1E3D] text-white">
            <div className="mx-auto max-w-[1440px] px-6 pb-6 pt-16 lg:px-12 lg:pt-20">

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">

                    {/* Company */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="mb-6 inline-flex items-center">
                            <Image
                                src="/images/logo.png"
                                alt="Thermo Expert Construction & Engineering"
                                width={220}
                                height={75}
                                className="h-auto w-[190px] object-contain"
                            />
                        </Link>

                        <p className="max-w-sm text-sm leading-7 text-white/65">
                            Delivering quality construction solutions for
                            residential, commercial and development projects.
                            Built on professionalism, reliability and lasting
                            workmanship.
                        </p>

                        <div className="mt-7 flex items-center gap-2">
                            <span className="h-1 w-8 bg-[#E5AD45]" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5AD45]">
                                Building with confidence
                            </span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-[#E5AD45]">
                            Quick Links
                        </h3>

                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-[#E5AD45]"
                                    >
                                        {link.label}
                                        <ArrowUpRight
                                            size={13}
                                            className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="lg:col-span-3">
                        <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-[#E5AD45]">
                            Our Services
                        </h3>

                        <ul className="space-y-4">
                            {serviceLinks.map((service) => (
                                <li key={service.href}>
                                    <Link
                                        href={service.href}
                                        className="text-sm text-white/70 transition-colors hover:text-[#E5AD45]"
                                    >
                                        {service.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="lg:col-span-3">
                        <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-[#E5AD45]">
                            Get In Touch
                        </h3>

                        <div className="space-y-5">
                            <div className="flex items-start gap-3">
                                <MapPin
                                    size={17}
                                    className="mt-1 shrink-0 text-[#E5AD45]"
                                />
                                <p className="text-sm leading-6 text-white/70">
                                    Contact us for project enquiries and
                                    consultation.
                                </p>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone
                                    size={17}
                                    className="mt-1 shrink-0 text-[#E5AD45]"
                                />
                                <Link
                                    href="/contact"
                                    className="text-sm text-white/70 transition-colors hover:text-[#E5AD45]"
                                >
                                    Contact our team
                                </Link>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail
                                    size={17}
                                    className="mt-1 shrink-0 text-[#E5AD45]"
                                />
                                <Link
                                    href="/contact"
                                    className="text-sm text-white/70 transition-colors hover:text-[#E5AD45]"
                                >
                                    Send an enquiry
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
                    <p className="text-xs leading-6 text-white/50">
                        © {new Date().getFullYear()} Thermo Expert Construction
                        Company Ltd. All rights reserved.
                    </p>

                    <p className="text-xs font-medium tracking-wide text-[#E5AD45]">
                        Building Today. Sustaining Tomorrow.
                    </p>
                </div>
            </div>
        </footer>
    );
}
