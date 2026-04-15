"use client";

import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const caseStudies = [
    {
        title: "Global Supply Re-alignment",
        client: "EuroLogistics Group",
        short: "Supply Chain",
        description: "Restructuring the entire supply chain network for a €4B logistics giant, resulting in a 24% reduction in operational overhead within 18 months.",
        color: "bg-[#111]",
        year: "2024",
    },
    {
        title: "The Digital Renaissance",
        client: "Legacy Publishers Inc",
        short: "Transformation",
        description: "Full digital transformation of a 100-year-old publishing house, migrating legacy archives to an AI-driven distribution platform.",
        color: "bg-[#1a1a1a]",
        year: "2023",
    },
    {
        title: "Cross-Border Acquisition",
        client: "Sino-American Tech",
        short: "M&A Advisory",
        description: "Strategic advisory for a $1.2B cross-border acquisition, managing cultural integration and regulatory compliance across three continents.",
        color: "bg-[#222]",
        year: "2022",
    },
    {
        title: "Sustainable Capital Growth",
        client: "Nordic Green Fund",
        short: "ESG Strategy",
        description: "Developing a sustainability-focused investment framework for a major pension fund, aligning portfolios with global climate targets.",
        color: "bg-[#2a2a2a]",
        year: "2024",
    }
];

export default function StackingShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Register plugin inside effect for React lifecycle safety
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>(".case-card");

            cards.forEach((card, index) => {
                if (index === cards.length - 1) return; // Don't pin the last card

                ScrollTrigger.create({
                    trigger: card,
                    start: "top top+=100",
                    pin: true,
                    pinSpacing: false,
                    endTrigger: ".stack-trigger-end",
                    end: "bottom top+=200",
                    id: `card-${index}`,
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div id="showcase" ref={containerRef} className="relative py-24 px-6 md:px-12 lg:px-24 bg-[#FCFBF7] dark:bg-black transition-colors duration-500">
            <div className="mb-20 max-w-7xl mx-auto">
                <span className="text-xs uppercase tracking-[0.5em] text-gold font-bold mb-4 block">
                    PORTFOLIO OF EXCELLENCE
                </span>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white">
                    High-Impact <span className="italic">Case Studies</span>
                </h2>
            </div>

            <div className="max-w-7xl mx-auto space-y-0 relative">
                {caseStudies.map((item, index) => (
                    <div
                        key={index}
                        className="case-card w-full mb-0 flex items-center justify-center sticky top-24"
                        style={{
                            top: `${100 + (index * 40)}px`,
                            zIndex: index + 1
                        }}
                    >
                        <div className={`w-full glass min-h-[500px] rounded-3xl p-12 md:p-20 flex flex-col md:flex-row gap-12 border border-black/5 dark:border-white/10 shadow-xl dark:shadow-2xl relative overflow-hidden bg-white/80 dark:bg-black/80`}>
                            {/* Subtle background number */}
                            <div className="absolute top-[-50px] right-[-50px] text-[300px] font-serif font-black text-black/[0.03] dark:text-white/5 pointer-events-none uppercase">
                                {item.short.split(' ')[0][0]}
                            </div>

                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-4 mb-10">
                                        <span className="px-4 py-1 border border-black/10 dark:border-white/20 rounded-full text-[10px] uppercase tracking-widest text-black/50 dark:text-white/60 font-bold">
                                            {item.year}
                                        </span>
                                        <span className="text-gold uppercase text-[10px] tracking-widest font-bold">
                                            {item.short}
                                        </span>
                                    </div>
                                    <h3 className="text-3xl md:text-5xl font-serif font-bold mb-8 leading-tight text-black dark:text-white">
                                        {item.title}
                                    </h3>
                                    <p className="text-black/50 dark:text-white/40 text-lg md:text-xl max-w-xl leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="mt-12">
                                    <span className="text-xs font-serif italic text-black/30 dark:text-white/30">Client:</span>
                                    <p className="text-xl font-serif font-bold text-black/80 dark:text-white/80">{item.client}</p>
                                </div>
                            </div>

                            <div className="hidden md:flex flex-1 items-center justify-center">
                                <div className="w-full aspect-[4/3] bg-black/[0.03] dark:bg-white/5 rounded-2xl flex items-center justify-center group overflow-hidden border border-black/5 dark:border-white/5">
                                    <div className="text-8xl font-serif font-black text-black/[0.05] dark:text-white/5 group-hover:scale-110 group-hover:text-gold/20 transition-all duration-1000">
                                        {item.short.slice(0, 2)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {/* Helper element to mark the end of stacking */}
                <div className="stack-trigger-end h-screen w-full pointer-events-none" />
            </div>
        </div>
    );
}
