"use client";

import Section from "@/components/ui/Section";
import { CheckCircle2 } from "lucide-react";

const steps = [
    {
        title: "Discovery & Analysis",
        description: "Deep-dive into current operations, financial metrics, and market positioning.",
        tags: ["Data Audit", "Stakeholder Interviews", "Gap Analysis"],
    },
    {
        title: "Strategic Synthesis",
        description: "Developing custom frameworks and long-term roadmaps for sustainable growth.",
        tags: ["Custom Frameworks", "Roadmap Development", "Risk Assessment"],
    },
    {
        title: "Architectural Execution",
        description: "Hands-on implementation of strategic changes with continuous monitoring.",
        tags: ["Change Management", "KPI Monitoring", "Iterative Refinement"],
    },
];

export default function Methodology() {
    return (
        <Section id="methodology" className="bg-[#FCFBF7]/80 dark:bg-black/90 transition-colors duration-500">
            <div className="flex flex-col lg:flex-row gap-20">
                <div className="lg:w-1/3">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 text-black dark:text-white">
                        The <span className="italic">Sterling</span> <br /> Methodology
                    </h2>
                    <p className="text-black/50 dark:text-white/40 text-lg leading-relaxed">
                        Our three-step proprietary approach ensures that every strategy
                        is grounded in data, refined by experience, and executed with
                        precision.
                    </p>
                </div>

                <div className="lg:w-2/3 space-y-8">
                    {steps.map((step, index) => (
                        <div key={index} className="glass p-12 rounded-2xl group hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-500 shadow-sm dark:shadow-none">
                            <div className="flex items-start gap-8">
                                <span className="text-5xl font-serif font-black text-black/[0.05] dark:text-white/10 group-hover:text-gold transition-colors duration-500">
                                    0{index + 1}
                                </span>
                                <div>
                                    <h3 className="text-2xl font-serif font-bold mb-4 text-black dark:text-white">{step.title}</h3>
                                    <p className="text-black/40 dark:text-white/40 mb-8 max-w-xl leading-relaxed">
                                        {step.description}
                                    </p>
                                    <div className="flex flex-wrap gap-3">
                                        {step.tags.map((tag, i) => (
                                            <span key={i} className="px-4 py-1.5 border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/5 rounded-full text-[10px] uppercase tracking-widest text-black/50 dark:text-white/50 font-bold">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
