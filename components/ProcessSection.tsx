
"use client";

import { motion } from "framer-motion";

const stages = [
    {
        number: "01",
        title: "CONSULTATION",
        description:
            "We listen to your ideas, understand your requirements and define the project scope.",
    },
    {
        number: "02",
        title: "PLANNING",
        description:
            "We prepare the project plan, coordinate resources and establish a clear schedule.",
    },
    {
        number: "03",
        title: "CONSTRUCTION",
        description:
            "Our team carries out the construction work with attention to quality and safety.",
    },
    {
        number: "04",
        title: "INSPECTION",
        description:
            "We inspect the work, check the details and ensure the project meets the agreed standards.",
    },
    {
        number: "05",
        title: "HANDOVER",
        description:
            "We complete the final checks and hand over the finished project to you.",
    },
];

export default function ProcessSection() {
    return (
        <section className="relative overflow-hidden bg-[#0A1E3D] py-20 text-white md:py-28">
            <div className="pointer-events-none absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:60px_60px]" />
            </div>

            <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <span className="h-px w-8 bg-[#E5AD45]" />
                        <p className="text-xs font-semibold tracking-[0.2em] text-[#E5AD45]">
                            OUR IMPACT
                        </p>
                        <span className="h-px w-8 bg-[#E5AD45]" />
                    </div>

                    <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                        FIVE STAGES.{" "}
                        <span className="text-[#E5AD45]">NO BLACK BOXES.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
                        From the first conversation to the final handover, every
                        stage is clear, structured and managed with care.
                    </p>
                </motion.div>

                <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
                    <div className="absolute left-0 right-0 top-7 hidden h-px bg-white/20 lg:block" />

                    {stages.map((stage, index) => (
                        <motion.div
                            key={stage.number}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            className="relative z-10"
                        >
                            <div className="mb-7 flex items-center gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#E5AD45] bg-[#0A1E3D] font-mono text-sm font-semibold text-[#E5AD45]">
                                    {stage.number}
                                </div>
                                <div className="h-px flex-1 bg-white/15 lg:hidden" />
                            </div>

                            <h3 className="mb-3 font-heading text-lg font-semibold tracking-wide text-white">
                                {stage.title}
                            </h3>

                            <p className="text-sm leading-7 text-white/65">
                                {stage.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
