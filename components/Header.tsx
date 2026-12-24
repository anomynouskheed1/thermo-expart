
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
];

export default function Header() {
    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

    const pathname = usePathname();

    useEffect(() => {
        setMobileOpen(false);
        setMobileServicesOpen(false);
        setServicesOpen(false);
    }, [pathname]);

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const linkClass = (href: string) =>
        `text-[13px] font-semibold tracking-wide transition-colors duration-200 ${isActive(href)
            ? "text-[#1768B3]"
            : "text-[#102D50] hover:text-[#1768B3]"
        }`;

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-[#E8EDF3] shadow-sm">

            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="h-[76px] lg:h-[86px] grid grid-cols-[1fr_auto] lg:grid-cols-[auto_1fr_auto] items-center gap-6">

                    {/* LOGO */}
                    <Link
                        href="/"
                        prefetch
                        className="relative flex items-center shrink-0"
                        aria-label="Thermo Expert Home"
                    >
                        <Image
                            src="/images/logo.png"
                            alt="Thermo Expert Construction & Engineering"
                            width={260}
                            height={76}
                            priority
                            className="h-12 sm:h-14 lg:h-[62px] w-auto object-contain"
                        />
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <nav
                        className="hidden lg:flex items-center justify-center gap-7 xl:gap-10"
                        aria-label="Main navigation"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                prefetch
                                aria-current={isActive(link.href) ? "page" : undefined}
                                className={linkClass(link.href)}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* SERVICES DROPDOWN */}
                        <div
                            className="relative"
                            onMouseEnter={() => setServicesOpen(true)}
                            onMouseLeave={() => setServicesOpen(false)}
                        >
                            <button
                                type="button"
                                onClick={() => setServicesOpen(!servicesOpen)}
                                aria-expanded={servicesOpen}
                                aria-haspopup="true"
                                className={`flex items-center gap-1.5 text-[13px] font-semibold tracking-wide transition-colors duration-200 ${pathname.startsWith("/services")
                                        ? "text-[#1768B3]"
                                        : "text-[#102D50] hover:text-[#1768B3]"
                                    }`}
                            >
                                Services

                                <ChevronDown
                                    size={15}
                                    className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            <AnimatePresence>
                                {servicesOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 pt-5 w-[320px]"
                                    >
                                        <div className="bg-white border border-[#E8EDF3] shadow-xl rounded-md overflow-hidden">

                                            <div className="p-2">
                                                {services.map((service) => (
                                                    <Link
                                                        key={service.slug}
                                                        href={`/services/${service.slug}`}
                                                        prefetch
                                                        onClick={() => setServicesOpen(false)}
                                                        className="group flex items-center justify-between px-4 py-3.5 rounded-sm hover:bg-[#F3F7FC] transition-colors"
                                                    >
                                                        <span className="text-[14px] font-medium text-[#102D50] group-hover:text-[#1768B3] transition-colors">
                                                            {service.title}
                                                        </span>

                                                        <ArrowUpRight
                                                            size={15}
                                                            className="text-[#1768B3] opacity-0 group-hover:opacity-100 transition-opacity"
                                                        />
                                                    </Link>
                                                ))}
                                            </div>

                                            <Link
                                                href="/services"
                                                prefetch
                                                onClick={() => setServicesOpen(false)}
                                                className="flex items-center justify-between px-5 py-4 border-t border-[#E8EDF3] bg-[#F7F9FC] text-[12px] font-bold uppercase tracking-wider text-[#1768B3] hover:bg-[#EEF4FA] transition-colors"
                                            >
                                                View All Services
                                                <ArrowUpRight size={16} />
                                            </Link>

                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* PROJECTS */}
                        <Link
                            href="/our-work"
                            prefetch
                            aria-current={isActive("/our-work") ? "page" : undefined}
                            className={linkClass("/our-work")}
                        >
                            Projects
                        </Link>

                        {/* CONTACT */}
                        <Link
                            href="/contact"
                            prefetch
                            aria-current={isActive("/contact") ? "page" : undefined}
                            className={linkClass("/contact")}
                        >
                            Contact
                        </Link>
                    </nav>

                    {/* DESKTOP CTA */}
                    <div className="hidden lg:flex items-center justify-end">
                        <Link
                            href="/contact"
                            prefetch
                            className="group inline-flex items-center gap-2 bg-[#102D50] hover:bg-[#1768B3] text-white px-5 xl:px-6 py-3 text-[12px] font-bold tracking-wide transition-all duration-300 rounded-sm"
                        >
                            Get a Quote

                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </Link>
                    </div>

                    {/* MOBILE MENU TOGGLE */}
                    <button
                        type="button"
                        className="lg:hidden flex items-center justify-center w-11 h-11 text-[#102D50] hover:bg-[#F3F7FC] rounded-sm transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-navigation"
                    >
                        {mobileOpen ? <X size={25} /> : <Menu size={26} />}
                    </button>

                </div>
            </div>

            {/* MOBILE NAVIGATION */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        id="mobile-navigation"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="lg:hidden bg-white border-t border-[#E8EDF3] overflow-hidden"
                    >
                        <nav
                            aria-label="Mobile navigation"
                            className="flex flex-col px-6 py-5 max-h-[80vh] overflow-y-auto"
                        >
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    prefetch
                                    className={`py-4 border-b border-[#E8EDF3] text-sm font-semibold ${isActive(link.href)
                                            ? "text-[#1768B3]"
                                            : "text-[#102D50]"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {/* MOBILE SERVICES */}
                            <button
                                type="button"
                                onClick={() =>
                                    setMobileServicesOpen(!mobileServicesOpen)
                                }
                                aria-expanded={mobileServicesOpen}
                                className="flex items-center justify-between py-4 border-b border-[#E8EDF3] text-sm font-semibold text-[#102D50]"
                            >
                                Services

                                <ChevronDown
                                    size={17}
                                    className={`transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            <AnimatePresence>
                                {mobileServicesOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden bg-[#F7F9FC] px-4"
                                    >
                                        {services.map((service) => (
                                            <Link
                                                key={service.slug}
                                                href={`/services/${service.slug}`}
                                                prefetch
                                                className="block py-3 text-sm text-[#102D50] hover:text-[#1768B3] border-b border-[#E8EDF3] last:border-0"
                                            >
                                                {service.title}
                                            </Link>
                                        ))}

                                        <Link
                                            href="/services"
                                            className="block py-3 text-sm font-semibold text-[#1768B3]"
                                        >
                                            View All Services →
                                        </Link>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* PROJECTS */}
                            <Link
                                href="/our-work"
                                prefetch
                                className={`py-4 border-b border-[#E8EDF3] text-sm font-semibold ${isActive("/our-work")
                                        ? "text-[#1768B3]"
                                        : "text-[#102D50]"
                                    }`}
                            >
                                Projects
                            </Link>

                            {/* CONTACT */}
                            <Link
                                href="/contact"
                                prefetch
                                className={`py-4 border-b border-[#E8EDF3] text-sm font-semibold ${isActive("/contact")
                                        ? "text-[#1768B3]"
                                        : "text-[#102D50]"
                                    }`}
                            >
                                Contact
                            </Link>

                            {/* MOBILE CTA */}
                            <Link
                                href="/contact"
                                prefetch
                                className="flex items-center justify-center gap-2 mt-5 py-4 bg-[#102D50] hover:bg-[#1768B3] text-white text-sm font-bold transition-colors rounded-sm"
                            >
                                Get a Quote
                                <ArrowUpRight size={17} />
                            </Link>

                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>

        </header>
    );
}
