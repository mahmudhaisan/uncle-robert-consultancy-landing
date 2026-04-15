"use client";

import Section from "@/components/ui/Section";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

export default function VideoShowcase() {
    return (
        <Section id="philosophy" className="bg-white dark:bg-black transition-colors duration-300">
            <div className="relative aspect-video md:aspect-[21/9] rounded-[2rem] overflow-hidden group">
                {/* Placeholder for video/ambient background */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-10 group/btn"
                    >
                        <Play size={32} className="text-white fill-white group-hover:text-gold group-hover:fill-gold transition-colors ml-1" />
                    </motion.button>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                            The Philosophy of <br />
                            <span className="italic">Unwavering</span> Focus.
                        </h2>
                        <p className="text-white/60 text-lg uppercase tracking-[0.3em] font-bold">
                            Watch our brand film
                        </p>
                    </motion.div>
                </div>
            </div>
        </Section>
    );
}
