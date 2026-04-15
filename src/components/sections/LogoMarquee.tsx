"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";

const logos = [
    "Goldman & Co", "Swiss Bank", "Oracle Dynamics", "Nordic Ventures",
    "Global Logistics", "Vertex Capital", "Apex Solutions", "Quantum Group"
];

export default function LogoMarquee() {
    const marqueeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!marqueeRef.current) return;

        const marqueeContent = marqueeRef.current.querySelector(".marquee-content");
        if (!marqueeContent) return;

        // Clone content for infinite loop
        const clone = marqueeContent.cloneNode(true);
        marqueeRef.current.appendChild(clone);

        const totalWidth = (marqueeContent as HTMLElement).offsetWidth;

        gsap.to([marqueeContent, clone], {
            x: -totalWidth,
            duration: 30,
            ease: "none",
            repeat: -1,
        });
    }, []);

    return (
        <div className="py-20 border-y border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/5 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
                <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 dark:text-white/40 font-bold">
                    Trusted by Fortune 500 Leaders Since 1996
                </p>
            </div>

            <div ref={marqueeRef} className="marquee-container relative">
                <div className="marquee-content flex items-center gap-20 px-10">
                    {logos.map((logo, i) => (
                        <span
                            key={i}
                            className="text-2xl md:text-3xl font-serif font-medium text-black/20 dark:text-white/20 whitespace-nowrap hover:text-black dark:hover:text-white transition-colors cursor-default"
                        >
                            {logo}
                        </span>
                    ))}
                    {/* Repeat for width coverage if screen is very wide */}
                    {logos.map((logo, i) => (
                        <span
                            key={`rep-${i}`}
                            className="text-2xl md:text-3xl font-serif font-medium text-black/20 dark:text-white/20 whitespace-nowrap"
                        >
                            {logo}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
