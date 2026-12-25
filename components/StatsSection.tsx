
"use client";

import { useEffect, useRef, useState } from "react";
import {
    motion,
    useInView,
    useReducedMotion,
} from "framer-motion";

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
    reducedMotion,
}: {
    value: number;
    suffix: string;
    active: boolean;
    reducedMotion: boolean;
}) {
    const [count, setCount] = useState(
        reducedMotion ? value : 0
    );

    useEffect(() => {
        if (!active) return;

        if (reducedMotion) {
            setCount(value);
            return;
        }

        let frame = 0;
        let startTime: number | null = null;

        const duration = 1800;

        const animate = (time: number) => {
            if (startTime === null) startTime = time;

            const progress = Math.min(
                (time - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 4);

            setCount(Math.round(value * eased));

            if (progress < 1) {
                frame = requestAnimationFrame(animate);
            }
        };

        frame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frame);
    }, [active, value, reducedMotion]);

    return (
        <>
            {count}
            {suffix}
        </>
    );
}

export default function StatsSection() {
    const sectionRef = useRef<HTMLElement | null>(null);

    const isInView = useInView(sectionRef, {
        once: true,
        margin: "-100px",
    });

    const prefersReducedMotion = useReducedMotion();

    const shouldReduceMotion = Boolean(prefersReducedMotion);

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.14,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : 28,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: shouldReduceMotion ? 0 : 0.7,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    return (
        <section
            ref={sectionRef}
            className="relative border-b border-gray-200 bg-white"
        >
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 divide-y divide-gray-200 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4"
                >
                    {statistics.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <motion.div
                                key={stat.label}
                                variants={itemVariants}
                                className="group flex items-start gap-5 px-4 py-9 sm:px-6 lg:px-7"
                            >
                                <motion.div
                                    initial={
                                        shouldReduceMotion
                                            ? false
                                            : { scale: 0.8, opacity: 0 }
                                    }
                                    animate={
                                        isInView
                                            ? { scale: 1, opacity: 1 }
                                            : {}
                                    }
                                    transition={{
                                        duration: 0.6,
                                        ease: [0.22, 1, 0.36, 1],
                                        delay: shouldReduceMotion ? 0 : 0.15,
                                    }}
                                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-sm bg-[#F3F6FA] text-[#1E5FA8] transition-colors duration-300 group-hover:bg-[#0A1E3D] group-hover:text-white"
                                >
                                    <Icon size={24} strokeWidth={1.7} />
                                </motion.div>

                                <div>
                                    <p className="font-heading text-3xl font-bold tracking-tight text-[#0A1E3D] md:text-4xl">
                                        <CountUp
                                            value={stat.value}
                                            suffix={stat.suffix}
                                            active={isInView}
                                            reducedMotion={shouldReduceMotion}
                                        />
                                    </p>

                                    <h3 className="mt-2 text-[11px] font-bold tracking-[0.09em] text-[#0A1E3D]">
                                        {stat.label}
                                    </h3>

                                    <p className="mt-2 max-w-[190px] text-xs leading-relaxed text-[#777F89]">
                                        {stat.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

            </div>
        </section>
    );
}
