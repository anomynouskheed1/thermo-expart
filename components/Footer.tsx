
"use client";

import { motion, useReducedMotion } from "framer-motion";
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
    const prefersReducedMotion = useReducedMotion();
    const reduceMotion = Boolean(prefersReducedMotion);

    const reveal = {
        hidden: {
            opacity: 0,
            y: reduceMotion ? 0 : 18,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: reduceMotion ? 0 : 0.65,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    const stagger = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: reduceMotion ? 0 : 0.1,
            },
        },
    };

    return (
        <footer className="bg-[#F8F9FB] text-[#182638]">

            {/* MAIN FOOTER */}
            <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-14 sm:px-8 lg:px-12 lg:pb-14 lg:pt-20">

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 gap-10 border-b border-[#DDE2E8] pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8"
                >

                    {/* COMPANY IDENTITY */}
                    <motion.div
                        variants={reveal}
                        className="lg:col-span-4 lg:pr-8"
                    >
                        <Link
                            href="/"
                            aria-label="Thermo Expert home"
                            className="mb-5 inline-flex"
                        >
                            <Image
                                src="/images/logo.png"
                                alt="Thermo Expert Construction & Engineering"
                                width={220}
                                height={75}
                                className="h-auto w-[190px] object-contain"
                            />
                        </Link>

                        <p className="max-w-sm text-sm leading-7 text-[#687484]">
                            Delivering quality construction solutions for
                            residential, commercial and development projects.
                            Built on professionalism, reliability and lasting
                            workmanship.
                        </p>

                        <div className="mt-6 flex items-center gap-3">
                            <span className="h-[3px] w-8 bg-[#D8A743]" />

                            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8B6B2E]">
                                Building with confidence
                            </span>
                        </div>
                    </motion.div>

                    {/* QUICK LINKS */}
                    <motion.div
                        variants={reveal}
                        className="lg:col-span-2"
                    >
                        <h3 className="mb-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0A1E3D]">
                            Explore
                        </h3>

                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-[#687484] transition-colors duration-300 hover:text-[#1E5FA8]"
                                    >
                                        {link.label}

                                        <ArrowUpRight
                                            size={13}
                                            className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* SERVICES */}
                    <motion.div
                        variants={reveal}
                        className="lg:col-span-3"
                    >
                        <h3 className="mb-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0A1E3D]">
                            Our Services
                        </h3>

                        <ul className="space-y-4">
                            {serviceLinks.map((service) => (
                                <li key={service.href}>
                                    <Link
                                        href={service.href}
                                        className="text-sm text-[#687484] transition-colors duration-300 hover:text-[#1E5FA8]"
                                    >
                                        {service.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* CONTACT */}
                    <motion.div
                        variants={reveal}
                        className="lg:col-span-3"
                    >
                        <h3 className="mb-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0A1E3D]">
                            Get In Touch
                        </h3>

                        <div className="space-y-5">

                            <Link
                                href="/contact"
                                className="group flex items-start gap-3"
                            >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#EAF0F7] text-[#1E5FA8] transition-colors duration-300 group-hover:bg-[#0A1E3D] group-hover:text-white">
                                    <MapPin size={16} />
                                </span>

                                <span className="pt-1 text-sm leading-6 text-[#687484] transition-colors group-hover:text-[#1E5FA8]">
                                    View our office location and contact details
                                </span>
                            </Link>

                            <Link
                                href="/contact"
                                className="group flex items-start gap-3"
                            >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#EAF0F7] text-[#1E5FA8] transition-colors duration-300 group-hover:bg-[#0A1E3D] group-hover:text-white">
                                    <Phone size={16} />
                                </span>

                                <span className="pt-1 text-sm text-[#687484] transition-colors group-hover:text-[#1E5FA8]">
                                    Contact our team
                                </span>
                            </Link>

                            <Link
                                href="/contact"
                                className="group flex items-start gap-3"
                            >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#EAF0F7] text-[#1E5FA8] transition-colors duration-300 group-hover:bg-[#0A1E3D] group-hover:text-white">
                                    <Mail size={16} />
                                </span>

                                <span className="pt-1 text-sm text-[#687484] transition-colors group-hover:text-[#1E5FA8]">
                                    Send an enquiry
                                </span>
                            </Link>

                        </div>
                    </motion.div>

                </motion.div>

                {/* FOOTER BOTTOM */}
                <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">

                    <p className="text-xs leading-6 text-[#87919E]">
                        © {new Date().getFullYear()} Thermo Expert Construction
                        Company Ltd. All rights reserved.
                    </p>

                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8B6B2E]">
                        Building Today. Sustaining Tomorrow.
                    </p>

                </div>
            </div>

            {/* NAVY BRAND ACCENT */}
            <div className="h-[5px] w-full bg-[#0A1E3D]" />

        </footer>
    );
}
