import Section from "@/components/ui/Section";

const testimonials = [
    {
        quote: "Robert's insight into global supply chains saved our firm millions in a single quarter. His methodology is rigorous and his intuition is unmatched.",
        author: "Marcello V.",
        position: "CEO, EuroLogistics",
    },
    {
        quote: "The transition from a family-run business to a global player was daunting. Sterling provided the operational clarity we needed to scale gracefully.",
        author: "Elizabeth Sterling",
        position: "Founder, Sterling Textiles",
    },
    {
        quote: "Boutique service with global impact. They don't just provide reports; they deliver roadmaps that work in the real world.",
        author: "Jameson K.",
        position: "Managing Director, Apex Capital",
    },
];

export default function Testimonials() {
    return (
        <Section className="bg-[#FCFBF7] dark:bg-black border-y border-black/5 dark:border-white/5 transition-colors duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                {testimonials.map((t, i) => (
                    <div key={i} className="relative">
                        <span className="absolute -top-10 -left-6 text-9xl font-serif font-black text-black/[0.03] dark:text-white/[0.03] select-none italic">
                            "
                        </span>
                        <div className="relative z-10">
                            <p className="text-xl font-serif italic text-black/80 dark:text-white/80 mb-10 leading-relaxed">
                                {t.quote}
                            </p>
                            <div>
                                <p className="font-bold text-lg text-black dark:text-white font-serif">{t.author}</p>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold">{t.position}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
