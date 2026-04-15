"use client";

import { useRef, useEffect } from "react";
import Section from "@/components/ui/Section";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const stats = [
    { label: "Successful Projects", value: 450, suffix: "+" },
    { label: "Client Retained", value: 94, suffix: "%" },
    { label: "Global Reach", value: 12, suffix: " Countries" },
    { label: "Billion $ Impact", value: 2.8, suffix: "B" },
];

export default function StatsCounter() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            gsap.from(".stat-item", {
                opacity: 0,
                y: 50,
                stagger: 0.1,
                duration: 1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                },
            });

            // Simple number animation could be added here, but for now we'll stick to entry
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <Section className="bg-[#FCFBF7] dark:bg-white/5 text-black dark:text-white py-32 transition-colors duration-500">
            <div ref={containerRef} className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-item flex flex-col items-center text-center">
                        <span className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 tracking-tighter text-black dark:text-white">
                            {stat.value}{stat.suffix}
                        </span>
                        <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold text-black/40 dark:text-white/40">
                            {stat.label}
                        </span>
                    </div>
                ))}
            </div>
        </Section>
    );
}
