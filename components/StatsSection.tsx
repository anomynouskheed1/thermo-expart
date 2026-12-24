
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
    Building2,
    Users,
    Award,
    CalendarCheck,
} from "lucide-react";

const statistics = [
    {
        value: 50,
        suffix: "+",
        label: "PROJECTS COMPLETED",
        description: "Across residential and commercial construction",
        icon: Building2,
    },
    {
        value: 40,
        suffix: "+",
        label: "HAPPY CLIENTS",
        description: "Built on trust and lasting relationships",
        icon: Users,
    },
    {
        value: 100,
        suffix: "%",
        label: "COMMITMENT TO QUALITY",
        description: "Professional standards on every project",
        icon: Award,
    },
    {
        value: 5,
        suffix: "+",
        label: "YEARS OF EXPERIENCE",
        description: "Experience in construction and building works",
        icon: CalendarCheck,
    },
];

function CountUp({
    value,
    suffix,
    active,
}: {
    value: number;
    suffix: string;
    active: boolean;
}) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!active) return;

        let frame = 0;
        const duration = 1600;
        let startTime: number | null = null;

        const animate = (time: number) => {
            if (startTime === null) startTime = time;

            const progress = Math.min(
                (time - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            setCount(Math.round(value * eased));

            if (progress < 1) {
                frame = requestAnimationFrame(animate);
            }
        };

        frame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frame);
    }, [active, value]);

    return (
        <>
            {count}{suffix}
        </>
    );
}

export default function StatsSection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, {
        once: true,
        margin: "-80px",
    });
    const prefersReducedMotion = useReducedMotion();

    return (
        <section
            ref={sectionRef}
            className="relative bg-white border-b border-gray-200"
        >
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200">

                    {statistics.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <motion.div
                                key={stat.label}
                                initial={
                                    prefersReducedMotion
                                        ? false
                                        : { opacity: 0, y: 20 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                }}
                                className="flex items-start gap-5 px-4 py-9 sm:px-6 lg:px-7"
                            >
                                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-[#F3F6FA] text-[#1E5FA8] rounded-sm">
                                    <Icon size={24} strokeWidth={1.7} />
                                </div>

                                <div>
                                    <p className="font-heading font-bold text-3xl md:text-4xl text-[#0A1E3D] tracking-tight">
                                        <CountUp
                                            value={stat.value}
                                            suffix={stat.suffix}
                                            active={
                                                prefersReducedMotion
                                                    ? false
                                                    : isInView
                                            }
                                        />
                                    </p>

                                    <h3 className="text-[#0A1E3D] text-[11px] font-bold tracking-[0.09em] mt-2">
                                        {stat.label}
                                    </h3>

                                    <p className="text-[#777F89] text-xs leading-relaxed mt-2 max-w-[190px]">
                                        {stat.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}
