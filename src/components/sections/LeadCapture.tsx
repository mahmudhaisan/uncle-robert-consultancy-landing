"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, Check, Send } from "lucide-react";

const steps = [
    {
        title: "Identify Your Current Scale",
        question: "What is your current monthly revenue range?",
        options: ["$0 - $50k", "$50k - $250k", "$250k - $1M", "$1M+"],
        field: "revenue",
    },
    {
        title: "Operational Complexity",
        question: "Which bottleneck is currently hindering your growth most?",
        options: ["Manual Processes", "Team Inefficiency", "Tech Stack Debt", "Lack of Clear Strategy"],
        field: "bottleneck",
    },
    {
        title: "Transformation Goals",
        question: "What is your primary objective for the next 12 months?",
        options: ["Double Profitability", "Full Process Automation", "Exit/Acquisition Ready", "Market Expansion"],
        field: "goal",
    },
    {
        title: "Contact Details",
        question: "Where should we send your confidential Audit results?",
        type: "form",
        field: "contact",
    }
];

export default function LeadCapture() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<Record<string, string>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleOptionSelect = (option: string) => {
        setFormData({ ...formData, [steps[currentStep].field]: option });
        if (currentStep < steps.length - 1) {
            setTimeout(() => setCurrentStep(currentStep + 1), 300);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    const progress = ((currentStep + 1) / steps.length) * 100;

    return (
        <Section id="audit" className="bg-[#FCFBF7] dark:bg-black py-32 overflow-hidden border-t border-black/5 dark:border-white/5">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-20">
                    <span className="text-xs uppercase tracking-[0.5em] text-gold font-bold mb-4 block">
                        EXCLUSIVE OPPORTUNITY
                    </span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#1A1A1A] dark:text-white">
                        The Strategic <span className="italic">Audit</span>
                    </h2>
                    <p className="mt-6 text-[#1A1A1A]/40 dark:text-white/40 text-lg">
                        Answer 4 brief questions to receive a custom operational roadmap.
                    </p>
                </div>

                <div className="relative glass rounded-[2.5rem] p-8 md:p-16 min-h-[500px] flex flex-col justify-center border-black/5 dark:border-white/10 bg-white/40 dark:bg-white/5 shadow-2xl shadow-gold/5">
                    {/* Progress Bar */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-black/5 dark:bg-white/5 overflow-hidden rounded-t-[2.5rem]">
                        <motion.div
                            className="h-full bg-gold"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5, ease: "circOut" }}
                        />
                    </div>

                    <AnimatePresence mode="wait">
                        {!isSubmitted ? (
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "circOut" }}
                                className="w-full"
                            >
                                <div className="mb-12">
                                    <div className="flex items-center gap-4 mb-6">
                                        <span className="text-gold font-serif italic text-2xl">0{currentStep + 1}</span>
                                        <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-black/30 dark:text-white/30">
                                            {steps[currentStep].title}
                                        </h3>
                                    </div>
                                    <h4 className="text-2xl md:text-3xl font-serif font-bold text-[#1A1A1A] dark:text-white leading-tight">
                                        {steps[currentStep].question}
                                    </h4>
                                </div>

                                {steps[currentStep].type === "form" ? (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <input
                                                required
                                                type="text"
                                                placeholder="Full Name"
                                                className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/5 dark:border-white/10 p-6 rounded-xl focus:border-gold outline-none transition-colors text-black dark:text-white placeholder:text-black/20 dark:placeholder:text-white/20 capitalize font-medium"
                                            />
                                            <input
                                                required
                                                type="email"
                                                placeholder="Professional Email"
                                                className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/5 dark:border-white/10 p-6 rounded-xl focus:border-gold outline-none transition-colors text-black dark:text-white placeholder:text-black/20 dark:placeholder:text-white/20 font-medium"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full py-6 bg-black dark:bg-white text-white dark:text-black font-bold uppercase text-[10px] tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-gold dark:hover:bg-gold transition-all duration-500 rounded-xl"
                                        >
                                            Submit for Audit results
                                            <Send size={14} />
                                        </button>
                                    </form>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {steps[currentStep].options?.map((option, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => handleOptionSelect(option)}
                                                className={`group p-6 text-left rounded-xl border transition-all duration-300 flex items-center justify-between ${formData[steps[currentStep].field] === option
                                                    ? "bg-gold border-gold text-white shadow-lg shadow-gold/20"
                                                    : "bg-black/[0.02] dark:bg-white/5 border-black/5 dark:border-white/10 hover:border-gold/50 text-[#1A1A1A] dark:text-white"
                                                    }`}
                                            >
                                                <span className="font-medium tracking-tight">{option}</span>
                                                <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${formData[steps[currentStep].field] === option
                                                    ? "bg-white border-white text-gold"
                                                    : "border-black/10 dark:border-white/20 group-hover:border-gold"
                                                    }`}>
                                                    {formData[steps[currentStep].field] === option && <Check size={14} />}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {currentStep > 0 && !isSubmitted && (
                                    <button
                                        onClick={() => setCurrentStep(currentStep - 1)}
                                        className="mt-12 flex items-center gap-2 text-[10px] uppercase tracking-widest text-black/30 dark:text-white/30 hover:text-gold transition-colors font-bold"
                                    >
                                        <ChevronLeft size={14} />
                                        Previous Step
                                    </button>
                                )}
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center"
                            >
                                <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-gold/20">
                                    <Check size={48} className="text-gold" />
                                </div>
                                <h3 className="text-3xl font-serif font-bold text-[#1A1A1A] dark:text-white mb-4">
                                    Audit Initiated.
                                </h3>
                                <p className="text-[#1A1A1A]/40 dark:text-white/40 text-lg max-w-sm mx-auto mb-10">
                                    Your data is being processed. A senior consultant will review your profile and reach out within 24 hours.
                                </p>
                                <button
                                    onClick={() => { setIsSubmitted(false); setCurrentStep(0); }}
                                    className="px-8 py-3 border border-black/10 dark:border-white/20 text-[10px] uppercase tracking-widest font-bold text-black/40 dark:text-white/40 hover:text-gold transition-colors"
                                >
                                    Dismiss
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </Section>
    );
}
