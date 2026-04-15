"use client";

import Section from "@/components/ui/Section";
import Image from "next/image";
import { motion } from "framer-motion";

const team = [
    {
        name: "Robert Sterling",
        role: "Founder & Senior Partner",
        specialty: "Global Strategy",
        bio: "With over 35 years in strategic advisory, Robert has guided dozens of Fortune 500 companies through complex shifts.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    },
    {
        name: "Elena Grace",
        role: "Partner",
        specialty: "Digital Transformation",
        bio: "Elena specializes in bridging the gap between legacy operations and cutting-edge digital ecosystems.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    },
    {
        name: "Marcus Thorne",
        role: "Partner",
        specialty: "M&A Advisory",
        bio: "Marcus has overseen cross-border acquisitions totaling over $15B in his 20-year career.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
    },
];

export default function Team() {
    return (
        <Section id="team" className="bg-[#FCFBF7] dark:bg-black transition-colors duration-500">
            <div className="mb-20">
                <span className="text-xs uppercase tracking-[0.5em] text-gold font-bold mb-4 block">
                    THE ARCHITECTS
                </span>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white">
                    Senior <span className="italic">Leadership</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {team.map((member, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6 bg-black/[0.05] dark:bg-white/5">
                            <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                <p className="text-white/80 text-sm leading-relaxed mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    {member.bio}
                                </p>
                                <span className="text-gold text-[10px] uppercase tracking-widest font-bold">
                                    Specialty: {member.specialty}
                                </span>
                            </div>
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-black dark:text-white mb-1">
                            {member.name}
                        </h3>
                        <p className="text-gold text-xs uppercase tracking-widest font-bold">
                            {member.role}
                        </p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
