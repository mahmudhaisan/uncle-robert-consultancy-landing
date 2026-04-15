"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!textRef.current) return;

        const ctx = gsap.context(() => {
            gsap.from(".hero-line", {
                y: 100,
                opacity: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: "power4.out",
                delay: 0.5,
            });

            gsap.from(".hero-btn", {
                opacity: 0,
                scale: 0.9,
                duration: 1,
                delay: 1.5,
                ease: "power3.out",
            });
        }, textRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-[95vh] flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#FCFBF7] dark:bg-[#0A0A0A] transition-colors duration-500"
        >
            {/* Background patterns - softer and more atmospheric */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 dark:bg-gold/10 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold/3 dark:bg-white/5 rounded-full blur-[120px] translate-y-1/4 -translate-x-1/4" />
            </div>

            <div ref={textRef} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                <div className="overflow-hidden mb-6">
                    <span className="hero-line block text-[10px] md:text-xs uppercase tracking-[0.6em] text-gold font-bold leading-none">
                        ESTABLISHED 1996 — 30 YEARS OF ARCHITECTURAL EXCELLENCE
                    </span>
                </div>

                <div className="overflow-hidden mb-8">
                    <h1 className="hero-line text-6xl md:text-8xl lg:text-9xl font-serif font-bold leading-[0.95] tracking-tight text-[#1A1A1A] dark:text-white">
                        Architecting <br />
                        <span className="italic font-normal serif-alt text-gold/90">Sustainable</span> Prosperity
                    </h1>
                </div>

                <div className="overflow-hidden mb-16">
                    <p className="hero-line text-lg md:text-xl text-[#1A1A1A]/50 dark:text-white/40 max-w-2xl mx-auto leading-relaxed font-medium">
                        Boutique strategic consultancy for global leaders. We transform complex
                        operational chaos into clear, high-yield digital roadmaps.
                    </p>
                </div>

                <div className="hero-btn flex flex-col md:flex-row items-center justify-center gap-8">
                    <button
                        onClick={() => document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })}
                        className="group px-10 py-5 bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] font-bold uppercase text-[10px] tracking-[0.4em] flex items-center gap-4 hover:bg-gold dark:hover:bg-gold transition-all duration-500 shadow-xl shadow-black/5 hover:shadow-gold/20"
                    >
                        Claim My Strategy Audit
                        <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
                    </button>
                    <button className="px-10 py-5 border border-[#1A1A1A]/10 dark:border-white/20 hover:border-gold transition-colors uppercase text-[10px] tracking-[0.4em] text-[#1A1A1A] dark:text-white font-bold">
                        The Portfolio
                    </button>
                </div>
            </div>

            {/* Aesthetic scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
                <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-gold to-transparent" />
            </div>
        </section>
    );
}
