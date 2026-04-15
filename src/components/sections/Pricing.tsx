import Section from "@/components/ui/Section";
import { Check } from "lucide-react";

const tiers = [
    {
        name: "Strategic Audit",
        price: "4.5k",
        description: "A comprehensive deep-dive into your current business model and performance.",
        features: [
            "Operational Audit", "Market Positioning Report", "SWOT Analysis Synthesis", "2-Day Executive Workshop"
        ],
        highlight: false,
    },
    {
        name: "Growth Roadmap",
        price: "12k",
        description: "Developing a full-scale growth strategy with 12-month execution roadmap.",
        features: [
            "Custom Strategic Framework", "Financial Projection Modeling", "Risk Management Protocol", "Monthly Advisory Cycles"
        ],
        highlight: true,
    },
    {
        name: "C-Suite Advisory",
        price: "Custom",
        description: "Ongoing partnership for long-term strategic evolution and legacy planning.",
        features: [
            "Dedicated Senior Partner", "Quarterly Strategy Refinement", "M&A Integration Support", "Global Network Access"
        ],
        highlight: false,
    },
];

export default function Pricing() {
    return (
        <Section id="pricing" className="bg-[#FCFBF7] dark:bg-black transition-colors duration-500">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-black dark:text-white">
                    Investment <span className="italic">Tiers</span>
                </h2>
                <p className="text-black/40 dark:text-white/40 max-w-2xl mx-auto text-lg leading-relaxed">
                    Transparent, value-driven investment structures for
                    businesses at every stage of their evolution.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {tiers.map((tier, index) => (
                    <div
                        key={index}
                        className={`glass p-12 rounded-3xl flex flex-col justify-between transition-all duration-500 hover:scale-[1.02] shadow-sm hover:shadow-xl dark:shadow-none ${tier.highlight ? "border-gold/30 bg-gold/[0.02]" : "border-black/5 dark:border-white/5"
                            }`}
                    >
                        <div>
                            <div className="mb-8">
                                <span className={`text-[10px] uppercase tracking-[0.4em] font-bold ${tier.highlight ? "text-gold" : "text-black/40 dark:text-white/40"}`}>
                                    {tier.name}
                                </span>
                                <div className="mt-4 flex items-baseline gap-1 text-black dark:text-white">
                                    <span className="text-5xl font-serif font-bold">${tier.price}</span>
                                    {tier.price !== "Custom" && <span className="text-black/20 dark:text-white/20 text-sm font-medium">/ workshop</span>}
                                </div>
                            </div>

                            <p className="text-black/40 dark:text-white/40 text-sm mb-10 leading-relaxed">
                                {tier.description}
                            </p>

                            <ul className="space-y-6 mb-12">
                                {tier.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-4 text-sm text-black/60 dark:text-white/60">
                                        <Check size={14} className="text-gold" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button className={`w-full py-4 uppercase text-[10px] tracking-[0.3em] font-bold transition-all duration-300 ${tier.highlight ? "bg-black dark:bg-white text-white dark:text-black hover:bg-gold dark:hover:bg-gold" : "border border-black/10 dark:border-white/20 hover:border-black dark:hover:border-white text-black dark:text-white"
                            }`}>
                            Select Plan
                        </button>
                    </div>
                ))}
            </div>
        </Section>
    );
}
