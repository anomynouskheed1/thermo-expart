
"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
    {
        title: "BUILDING SPACES.",
        description:
            "Creating quality spaces for living, working and growing. We bring your vision to life through reliable construction and professional workmanship.",
    },
    {
        title: "BUILT ON TRUST.\nBUILT TO LAST.",
        description:
            "From the first foundation to the final finishing, we deliver construction solutions designed around quality, durability and your vision.",
    },
];

const HOLD_DURATION = 5000;
const TYPING_SPEED = 65;
const DELETING_SPEED = 35;

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [typedText, setTypedText] = useState("");
    const [animationKey, setAnimationKey] = useState(0);

    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>;
        let cancelled = false;

        const typeText = (slideIndex: number, position: number) => {
            if (cancelled) return;

            const title = slides[slideIndex].title;
            setTypedText(title.slice(0, position));

            if (position < title.length) {
                timeout = setTimeout(
                    () => typeText(slideIndex, position + 1),
                    TYPING_SPEED
                );
            } else {
                timeout = setTimeout(
                    () => deleteText(slideIndex, title.length),
                    HOLD_DURATION
                );
            }
        };

        const deleteText = (slideIndex: number, position: number) => {
            if (cancelled) return;

            const title = slides[slideIndex].title;
            setTypedText(title.slice(0, position));

            if (position > 0) {
                timeout = setTimeout(
                    () => deleteText(slideIndex, position - 1),
                    DELETING_SPEED
                );
            } else {
                const nextSlide = (slideIndex + 1) % slides.length;

                setCurrentSlide(nextSlide);

                timeout = setTimeout(
                    () => typeText(nextSlide, 1),
                    250
                );
            }
        };

        setTypedText("");
        typeText(currentSlide, 1);

        return () => {
            cancelled = true;
            clearTimeout(timeout);
        };
    }, [animationKey]);

    const handleSlideChange = (index: number) => {
        setCurrentSlide(index);
        setTypedText("");
        setAnimationKey((previous) => previous + 1);
    };

    const slide = slides[currentSlide];

    const entranceTransition = shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

    return (
        <section className="relative w-full min-h-[820px] sm:min-h-[760px] lg:min-h-[760px] pt-[76px] lg:pt-[86px] overflow-hidden bg-[#102D50]">

            {/* HERO IMAGE */}
            <motion.div
                className="absolute inset-0"
                initial={{ scale: shouldReduceMotion ? 1 : 1.06 }}
                animate={{ scale: 1 }}
                transition={{
                    duration: shouldReduceMotion ? 0 : 1.4,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <Image
                    src="/images/hero.png"
                    alt="Thermo Expert construction professional inspecting a completed residential bungalow"
                    fill
                    priority
                    quality={95}
                    sizes="100vw"
                    className="object-cover object-[68%_32%] sm:object-[62%_center] lg:object-center"
                />
            </motion.div>

            {/* DESKTOP NAVY GRADIENT */}
            <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/75 to-[#0B2545]/10" />

            {/* MOBILE IMAGE VISIBILITY + BOTTOM TEXT CONTRAST */}
            <div className="absolute inset-0 lg:hidden bg-gradient-to-b from-[#0B2545]/5 via-[#0B2545]/10 to-[#0B2545]/95" />

            {/* MOBILE SIDE CONTRAST */}
            <div className="absolute inset-0 lg:hidden bg-gradient-to-r from-[#0B2545]/35 via-transparent to-transparent" />

            {/* DESKTOP ACCENT */}
            <div className="absolute left-0 bottom-0 w-28 h-[4px] bg-[#1768B3]" />

            {/* HERO CONTENT */}
            <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 min-h-[744px] sm:min-h-[684px] lg:min-h-[674px] flex items-end lg:items-center">

                <div className="w-full max-w-[690px] pt-[285px] pb-12 sm:pt-[230px] sm:pb-16 lg:py-24">

                    {/* EYEBROW */}
                    <motion.div
                        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            ...entranceTransition,
                            delay: shouldReduceMotion ? 0 : 0.15,
                        }}
                        className="flex items-center gap-3 mb-6 sm:mb-7"
                    >
                        <span className="w-9 h-[2px] bg-[#4AA8E8]" />

                        <p className="text-[#8CC9F5] text-[9px] sm:text-xs font-bold tracking-[0.16em] sm:tracking-[0.2em] uppercase">
                            THERMO EXPERT CONSTRUCTION & ENGINEERING
                        </p>
                    </motion.div>

                    {/* TYPEWRITER HEADLINE */}
                    <motion.h1
                        key={currentSlide}
                        aria-label={slide.title.replace("\n", " ")}
                        initial={{
                            opacity: 0,
                            y: shouldReduceMotion ? 0 : 24,
                        }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            ...entranceTransition,
                            delay: shouldReduceMotion ? 0 : 0.25,
                        }}
                        className="font-heading font-extrabold text-white text-[clamp(2.7rem,6vw,5.6rem)] leading-[1.02] tracking-[-0.045em] whitespace-pre-line min-h-[2.1em] mb-5 sm:mb-7"
                    >
                        {typedText}

                        <motion.span
                            aria-hidden="true"
                            animate={
                                shouldReduceMotion
                                    ? { opacity: 1 }
                                    : { opacity: [1, 0, 1] }
                            }
                            transition={{
                                duration: 0.8,
                                repeat: shouldReduceMotion ? 0 : Infinity,
                            }}
                            className="inline-block w-[3px] sm:w-[4px] h-[0.8em] bg-[#4AA8E8] ml-1 align-middle"
                        />
                    </motion.h1>

                    {/* CHANGING DESCRIPTION */}
                    <motion.p
                        key={`description-${currentSlide}`}
                        initial={{
                            opacity: 0,
                            y: shouldReduceMotion ? 0 : 14,
                        }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: shouldReduceMotion ? 0 : 0.55,
                            delay: shouldReduceMotion ? 0 : 0.15,
                        }}
                        className="text-white/85 font-body text-sm sm:text-base lg:text-lg leading-[1.8] max-w-[530px] mb-7 sm:mb-9 min-h-[110px]"
                    >
                        {slide.description}
                    </motion.p>

                    {/* CALL TO ACTION BUTTONS */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: shouldReduceMotion ? 0 : 18,
                        }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            ...entranceTransition,
                            delay: shouldReduceMotion ? 0 : 0.35,
                        }}
                        className="flex flex-wrap items-center gap-3 sm:gap-4"
                    >
                        <Link
                            href="/services"
                            className="group inline-flex items-center gap-2 sm:gap-3 bg-[#1768B3] hover:bg-[#0F5799] text-white px-4 sm:px-7 py-4 text-[10px] sm:text-xs font-bold tracking-wide transition-all duration-300 rounded-sm"
                        >
                            EXPLORE OUR SERVICES

                            <ArrowRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href="/our-work"
                            className="group inline-flex items-center gap-2 sm:gap-3 border border-white/70 hover:border-white hover:bg-white text-white hover:text-[#102D50] px-4 sm:px-7 py-4 text-[10px] sm:text-xs font-bold tracking-wide transition-all duration-300 rounded-sm"
                        >
                            VIEW OUR PROJECTS

                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </Link>
                    </motion.div>

                    {/* SLIDE INDICATORS */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            duration: shouldReduceMotion ? 0 : 0.6,
                            delay: shouldReduceMotion ? 0 : 0.5,
                        }}
                        className="flex items-center gap-3 mt-10 sm:mt-14"
                    >
                        {slides.map((item, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => handleSlideChange(index)}
                                aria-label={`Show slide ${index + 1}`}
                                aria-current={
                                    currentSlide === index ? "true" : undefined
                                }
                                className={`relative h-[4px] transition-all duration-300 ${currentSlide === index
                                        ? "w-12 bg-[#4AA8E8]"
                                        : "w-5 bg-white/50 hover:bg-white"
                                    }`}
                            />
                        ))}

                        <span className="ml-2 text-white/60 text-[10px] tracking-[0.2em] font-semibold">
                            0{currentSlide + 1} / 02
                        </span>
                    </motion.div>

                </div>
            </div>

        </section>
    );
}
