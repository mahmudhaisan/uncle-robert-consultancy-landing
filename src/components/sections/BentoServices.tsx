import Section from "@/components/ui/Section";
import { Briefcase, BarChart, Shield, Zap, Globe, TrendingUp } from "lucide-react";

const services = [
    {
        title: "Strategic Advisory",
        description: "High-level guidance for C-suite executives on market positioning and long-term vision.",
        icon: <Briefcase className="w-8 h-8" />,
        size: "col-span-2 row-span-2",
        color: "bg-blue-900/10",
    },
    {
        title: "Financial Restructuring",
        description: "Tailored solutions for optimizing capital structure and debt management.",
        icon: <BarChart className="w-8 h-8" />,
        size: "col-span-1 row-span-1",
        color: "bg-purple-900/10",
    },
    {
        title: "Risk Mitigation",
        description: "Protecting your legacy with comprehensive risk assessment and resilience frameworks.",
        icon: <Shield className="w-8 h-8" />,
        size: "col-span-1 row-span-1",
        color: "bg-red-900/10",
    },
    {
        title: "Digital Acceleration",
        description: "Modernizing legacy systems with cutting-edge data and AI integration.",
        icon: <Zap className="w-8 h-8" />,
        size: "col-span-1 row-span-2",
        color: "bg-yellow-900/10",
    },
    {
        title: "M&A Integration",
        description: "Ensuring smooth transitions and synergy realization during mergers and acquisitions.",
        icon: <Globe className="w-8 h-8" />,
        size: "col-span-1 row-span-1",
        color: "bg-green-900/10",
    },
    {
        title: "Sales Excellence",
        description: "Driving revenue growth through optimized sales processes and team performance.",
        icon: <TrendingUp className="w-8 h-8" />,
        size: "col-span-1 row-span-1",
        color: "bg-indigo-900/10",
    },
];

export default function BentoServices() {
    return (
        <Section id="services" className="bg-[#FCFBF7] dark:bg-black transition-colors duration-500">
            <div className="mb-20">
                <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-black dark:text-white">
                    Architectural <br />
                    <span className="italic text-gold">Offerings</span>
                </h2>
                <p className="text-black/40 dark:text-white/40 text-lg max-w-2xl leading-relaxed">
                    Comprehensive consulting services designed for
                    complexity and built for performance.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px]">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className={`${service.size} glass p-8 group hover:border-gold/30 transition-all duration-500 flex flex-col justify-between overflow-hidden relative shadow-sm dark:shadow-none hover:shadow-xl dark:hover:shadow-none`}
                    >
                        <div className={`absolute -right-4 -bottom-4 w-32 h-32 ${service.color} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                        <div className="relative z-10">
                            <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500 origin-left">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-serif font-bold mb-4 text-black dark:text-white">{service.title}</h3>
                            <p className="text-black/40 dark:text-white/40 group-hover:text-black dark:group-hover:text-white/70 transition-colors duration-500 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </div>

                        <div className="relative z-10 flex items-center gap-2 text-[10px] uppercase tracking-widest text-black/20 dark:text-white/20 group-hover:text-gold transition-colors duration-500 font-bold">
                            Explore service <span className="text-lg">→</span>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
