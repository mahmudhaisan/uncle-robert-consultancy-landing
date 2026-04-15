"use client";

import Section from "@/components/ui/Section";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const articles = [
    {
        title: "The Future of Generative Strategy",
        category: "Thought Leadership",
        date: "March 2026",
        excerpt: "How AI is redefining the way we approach long-term corporate planning and objective setting.",
        readTime: "8 min read",
    },
    {
        title: "Legacy Planning in the Digital Age",
        category: "Asset Management",
        date: "February 2026",
        excerpt: "Ensuring generational wealth persists through market volatility and technological disruption.",
        readTime: "12 min read",
    },
    {
        title: "The Psychology of Market Cycles",
        category: "Economic Outlook",
        date: "January 2026",
        excerpt: "Understanding the human drivers behind the numbers. A deep dive into current market sentiment.",
        readTime: "6 min read",
    },
];

export default function Blog() {
    return (
        <Section id="blog" className="bg-[#FCFBF7]/50 dark:bg-white/[0.02] transition-colors duration-500">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                <div>
                    <span className="text-xs uppercase tracking-[0.5em] text-gold font-bold mb-4 block">
                        INSIGHTS & BEYOND
                    </span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-black dark:text-white">
                        Intellectual <br />
                        <span className="italic text-gold">Capital</span>
                    </h2>
                </div>
                <button className="px-8 py-3 border border-black/10 dark:border-white/20 text-xs uppercase tracking-widest font-bold text-black dark:text-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all">
                    View All Articles
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {articles.map((article, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group flex flex-col justify-between p-8 bg-white dark:bg-black border border-black/5 dark:border-white/10 rounded-2xl hover:border-gold/30 transition-all duration-500 shadow-sm hover:shadow-xl dark:shadow-none"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-12">
                                <span className="text-gold text-[10px] uppercase tracking-widest font-bold">
                                    {article.category}
                                </span>
                                <ArrowUpRight size={20} className="text-black/20 dark:text-white/20 group-hover:text-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-black dark:text-white mb-6 group-hover:text-gold transition-colors">
                                {article.title}
                            </h3>
                            <p className="text-black/40 dark:text-white/40 text-sm leading-relaxed mb-8">
                                {article.excerpt}
                            </p>
                        </div>
                        <div className="flex justify-between items-center pt-8 border-t border-black/5 dark:border-white/5">
                            <span className="text-[10px] uppercase tracking-widest text-black/30 dark:text-white/30 font-bold">
                                {article.date}
                            </span>
                            <span className="text-[10px] uppercase tracking-widest text-black/30 dark:text-white/30 font-bold">
                                {article.readTime}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
