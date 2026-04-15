import Section from "@/components/ui/Section";
import { Calendar, Award, TrendingUp, Users } from "lucide-react";

const milestones = [
    {
        year: "1996",
        title: "The Foundation",
        description: "Robert Sterling founded the consultancy in London, focusing on mid-market industrial strategy.",
        icon: <Calendar className="w-5 h-5" />,
    },
    {
        year: "2005",
        title: "Global Expansion",
        description: "Opening offices in New York and Singapore to serve multinational conglomerates.",
        icon: <Users className="w-5 h-5" />,
    },
    {
        year: "2015",
        title: "Digital Transformation",
        description: "Pioneered proprietary data-driven frameworks for operational efficiency.",
        icon: <TrendingUp className="w-5 h-5" />,
    },
    {
        year: "2026",
        title: "30 Years of Impact",
        description: "Consolidated as a premier boutique firm for legacy planning and strategic growth.",
        icon: <Award className="w-5 h-5" />,
    },
];

export default function Timeline() {
    return (
        <Section id="timeline" className="bg-[#FCFBF7] dark:bg-black transition-colors duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 border-l border-black/10 dark:border-white/10 ml-4 md:ml-0 md:pl-0">
                <div className="sticky top-32 h-fit md:pr-12">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 text-black dark:text-white">
                        Three Decades of <br />
                        <span className="italic text-gold">Strategic Vision</span>
                    </h2>
                    <p className="text-black/50 dark:text-white/50 text-lg max-w-md leading-relaxed">
                        Our journey is defined by the success of our clients.
                        From local businesses to global giants, we've navigated
                        every economic cycle with poise and precision.
                    </p>
                </div>

                <div className="space-y-24">
                    {milestones.map((milestone, index) => (
                        <div key={index} className="relative pl-12 group">
                            <div className="absolute left-[-6px] top-2 w-3 h-3 rounded-full bg-gold border-[3px] border-white dark:border-black scale-0 group-hover:scale-100 transition-transform duration-500" />
                            <div className="flex items-center gap-4 mb-4 text-gold">
                                <div className="p-2 border border-gold/20 rounded-lg">
                                    {milestone.icon}
                                </div>
                                <span className="text-2xl font-serif font-bold">{milestone.year}</span>
                            </div>
                            <h3 className="text-2xl font-serif font-bold mb-4 text-black dark:text-white">{milestone.title}</h3>
                            <p className="text-black/40 dark:text-white/40 leading-relaxed text-lg">
                                {milestone.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
