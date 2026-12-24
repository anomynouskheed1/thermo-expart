
"use client";

import { motion } from "framer-motion";
import {
    ArrowRight,
    MapPin,
    Phone,
    Mail,
    MessageCircle,
    ChevronDown,
} from "lucide-react";
import { services } from "@/lib/services";

const PHONE_NUMBER = "0717803558";
const WHATSAPP_NUMBER = "254717803558";
const EMAIL_ADDRESS = "eminencecleanin@gmail.com";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#F8F8F6] pb-24 pt-28 text-[#17243A] md:pt-32">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">

                {/* PAGE INTRODUCTION */}
                <section className="mb-14 grid grid-cols-1 items-end gap-7 border-b border-[#17243A]/10 pb-10 md:mb-16 md:pb-12 lg:grid-cols-2">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="mb-5 flex items-center gap-3"
                        >
                            <span className="h-px w-8 bg-[#E5AD45]" />
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9852F]">
                                GET IN TOUCH
                            </p>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-[3.5rem]"
                        >
                            LET&apos;S TALK
                            <span className="text-[#B9852F]"> ABOUT YOUR PROJECT.</span>
                        </motion.h1>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-xl text-sm leading-7 text-[#17243A]/65 md:text-base lg:ml-auto"
                    >
                        Have a project in mind? Get in touch with Thermo Expert
                        or submit your project details below. We&apos;ll be glad
                        to hear from you.
                    </motion.p>
                </section>

                {/* CONTACT CONTENT */}
                <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">

                    {/* DIRECT CONTACT */}
                    <div className="lg:col-span-4">
                        <div className="mb-6">
                            <h2 className="font-heading text-xl font-semibold md:text-2xl">
                                DIRECT INQUIRIES
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-[#17243A]/55">
                                Reach us through the contact details below.
                            </p>
                        </div>

                        <div className="space-y-4">

                            {/* OFFICE ADDRESS */}
                            <div className="border border-[#17243A]/10 bg-white p-6 transition-colors hover:border-[#E5AD45]">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center bg-[#F5F1E7] text-[#B9852F]">
                                        <MapPin size={17} />
                                    </div>
                                    <span className="text-xs font-semibold uppercase tracking-wider text-[#17243A]/55">
                                        Office Address
                                    </span>
                                </div>

                                <p className="text-sm leading-7 text-[#17243A]/75">
                                    Blessed House, 4th Floor,
                                    <br />
                                    Suite No. 71, Thika Road,
                                    <br />
                                    Opposite Garden City,
                                    <br />
                                    Nairobi, Kenya.
                                </p>
                            </div>

                            {/* PHONE */}
                            <a
                                href={`tel:+254${PHONE_NUMBER.slice(1)}`}
                                className="block border border-[#17243A]/10 bg-white p-6 transition-colors hover:border-[#E5AD45]"
                            >
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center bg-[#F5F1E7] text-[#B9852F]">
                                        <Phone size={17} />
                                    </div>
                                    <span className="text-xs font-semibold uppercase tracking-wider text-[#17243A]/55">
                                        Phone
                                    </span>
                                </div>

                                <p className="text-base font-semibold text-[#17243A]">
                                    {PHONE_NUMBER}
                                </p>
                            </a>

                            {/* EMAIL */}
                            <a
                                href={`mailto:${EMAIL_ADDRESS}`}
                                className="block border border-[#17243A]/10 bg-white p-6 transition-colors hover:border-[#E5AD45]"
                            >
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center bg-[#F5F1E7] text-[#B9852F]">
                                        <Mail size={17} />
                                    </div>
                                    <span className="text-xs font-semibold uppercase tracking-wider text-[#17243A]/55">
                                        Email
                                    </span>
                                </div>

                                <p className="break-all text-sm font-medium text-[#17243A]">
                                    {EMAIL_ADDRESS}
                                </p>
                            </a>

                            {/* WHATSAPP */}
                            <a
                                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex w-full items-center justify-between border border-[#25D366]/25 bg-[#25D366]/5 px-6 py-5 transition-colors hover:bg-[#25D366]"
                            >
                                <div className="flex items-center gap-3">
                                    <MessageCircle
                                        size={19}
                                        className="text-[#25D366] transition-colors group-hover:text-white"
                                    />
                                    <div>
                                        <p className="text-sm font-semibold text-[#17243A] transition-colors group-hover:text-white">
                                            Chat on WhatsApp
                                        </p>
                                        <p className="mt-1 text-xs text-[#17243A]/50 transition-colors group-hover:text-white/75">
                                            Send us a direct message
                                        </p>
                                    </div>
                                </div>

                                <ArrowRight
                                    size={18}
                                    className="text-[#25D366] transition-all group-hover:translate-x-1 group-hover:text-white"
                                />
                            </a>
                        </div>
                    </div>

                    {/* ENQUIRY FORM */}
                    <div className="lg:col-span-8">
                        <div className="border border-[#17243A]/10 bg-white p-6 sm:p-8 md:p-10">
                            <div className="mb-8 border-b border-[#17243A]/10 pb-6">
                                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#B9852F]">
                                    PROJECT ENQUIRY
                                </p>

                                <h2 className="font-heading text-2xl font-semibold md:text-3xl">
                                    Tell us about your project
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-[#17243A]/55">
                                    Fill in the details below so we can understand
                                    what you&apos;re looking for.
                                </p>
                            </div>

                            <form
                                className="space-y-6"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                <div>
                                    <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Your full name"
                                        required
                                        className="w-full border border-[#17243A]/15 bg-[#F8F8F6] px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-[#17243A]/35 focus:border-[#B9852F]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="contact-info" className="mb-2 block text-sm font-semibold">
                                        Phone Number / Email
                                    </label>
                                    <input
                                        type="text"
                                        id="contact-info"
                                        name="contact"
                                        placeholder="Your phone number or email address"
                                        required
                                        className="w-full border border-[#17243A]/15 bg-[#F8F8F6] px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-[#17243A]/35 focus:border-[#B9852F]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="service" className="mb-2 block text-sm font-semibold">
                                        Service Required
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="service"
                                            name="service"
                                            defaultValue=""
                                            required
                                            className="w-full appearance-none border border-[#17243A]/15 bg-[#F8F8F6] px-4 py-3.5 pr-12 text-sm outline-none transition-colors focus:border-[#B9852F]"
                                        >
                                            <option value="" disabled>
                                                Select a service
                                            </option>
                                            {services.map((service) => (
                                                <option key={service.slug} value={service.title}>
                                                    {service.title}
                                                </option>
                                            ))}
                                        </select>

                                        <ChevronDown
                                            size={17}
                                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#17243A]/50"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="location" className="mb-2 block text-sm font-semibold">
                                        Project Location
                                    </label>
                                    <input
                                        type="text"
                                        id="location"
                                        name="location"
                                        placeholder="Area / town / address"
                                        required
                                        className="w-full border border-[#17243A]/15 bg-[#F8F8F6] px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-[#17243A]/35 focus:border-[#B9852F]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                                        Project Description
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        placeholder="Briefly describe the project or work you need..."
                                        className="w-full resize-y border border-[#17243A]/15 bg-[#F8F8F6] px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-[#17243A]/35 focus:border-[#B9852F]"
                                    />
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        className="group flex w-full items-center justify-center gap-4 bg-[#0A1E3D] px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-300 hover:bg-[#E5AD45] hover:text-[#0A1E3D]"
                                    >
                                        Submit Enquiry
                                        <ArrowRight
                                            size={17}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </section>

                {/* OFFICE LOCATION */}
                <section className="mt-16 flex min-h-[280px] items-center justify-center border border-[#17243A]/10 bg-[#F0F0EB] px-6 py-12 md:min-h-[350px]">
                    <div className="max-w-md text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-white text-[#B9852F]">
                            <MapPin size={22} />
                        </div>

                        <h2 className="font-heading text-xl font-semibold">
                            Visit Our Office
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#17243A]/60">
                            Blessed House, 4th Floor, Suite No. 71,
                            Thika Road, opposite Garden City, Nairobi.
                        </p>

                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Blessed+House+Thika+Road+Opposite+Garden+City+Nairobi+Kenya"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B9852F] hover:text-[#0A1E3D]"
                        >
                            Get Directions
                            <ArrowRight size={15} />
                        </a>
                    </div>
                </section>

            </div>
        </main>
    );
}
