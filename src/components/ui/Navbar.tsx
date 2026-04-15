"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Case Studies", href: "#showcase" },
    { name: "Methodology", href: "#methodology" },
    { name: "Pricing", href: "#pricing" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
                ? "bg-[#FCFBF7]/90 dark:bg-black/90 backdrop-blur-md py-4 border-b border-black/5 dark:border-white/10 shadow-sm"
                : "bg-transparent py-8"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex justify-between items-center">
                <Link href="/" className="text-2xl font-serif font-bold tracking-tight text-black dark:text-white">
                    Uncle Robert<span className="text-gold">.</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/40 dark:text-white/40 hover:text-gold dark:hover:text-gold transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <ThemeToggle />
                    <button
                        onClick={() => document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-8 py-3 bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-gold dark:hover:bg-gold transition-all duration-500 shadow-lg shadow-black/5"
                    >
                        Strategic Audit
                    </button>
                </div>

                {/* Mobile Toggle & Theme */}
                <div className="flex items-center gap-4 md:hidden">
                    <ThemeToggle />
                    <button className="text-black dark:text-white" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-white dark:bg-black border-b border-black/5 dark:border-white/10 p-6 flex flex-col space-y-4 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-lg font-serif text-black dark:text-white"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-bold uppercase text-xs tracking-widest mt-4">
                            Get Started
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
