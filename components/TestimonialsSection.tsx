
"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        quote:
            "The team demonstrated professionalism and attention to detail throughout the project. Communication was clear, and the work was handled with care.",
    },
    {
        quote:
            "From planning to execution, the process was well organised. We appreciated the commitment to quality and the effort put into the work.",
    },
    {
        quote:
            "A structured approach, good workmanship and a team that takes its responsibilities seriously. The experience was positive from start to finish.",
    },
];

export default function TestimonialsSection() {
    return (
        <section className="bg-[#F8F8F6] py-20 text-[#17243A] md:py-28">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 text-center"
                >
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <span className="h-px w-8 bg-[#E5AD45]" />
                        <p className="text-xs font-semibold tracking-[0.2em] text-[#B9852F]">
                            CLIENT FEEDBACK
                        </p>
                        <span className="h-px w-8 bg-[#E5AD45]" />
                    </div>

                    <h2 className="font-heading text-3xl font-semibold leading-tight md:text-5xl">
                        THE PEOPLE WHO <span className="text-[#B9852F]">TRUST</span>
                        <br className="hidden sm:block" /> OUR WORK.
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#17243A]/65 md:text-base">
                        Quality construction is built on clear communication,
                        reliable service and attention to every detail.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {testimonials.map((item, index) => (
                        <motion.article
                            key={index}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.12,
                            }}
                            className="flex h-full flex-col border border-[#17243A]/10 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-lg md:p-8"
                        >
                            <div className="mb-7 flex items-center justify-between">
                                <Quote
                                    size={30}
                                    strokeWidth={1.5}
                                    className="text-[#D5A044]"
                                />
                                <div className="flex gap-1 text-[#D5A044]">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            size={15}
                                            fill="currentColor"
                                            strokeWidth={1}
                                        />
                                    ))}
                                </div>
                            </div>

                            <p className="flex-1 text-sm leading-7 text-[#17243A]/75">
                                “{item.quote}”
                            </p>

                            <div className="mt-8 border-t border-[#17243A]/10 pt-5">
                                <p className="text-xs font-semibold tracking-[0.15em] text-[#B9852F]">
                                    CLIENT FEEDBACK
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
