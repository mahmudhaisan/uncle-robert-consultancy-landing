import Section from "@/components/ui/Section";
import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from "lucide-react";

export default function ContactFooter() {
    return (
        <footer className="bg-[#FCFBF7] dark:bg-black pt-24 pb-12 transition-colors duration-500 border-t border-black/5 dark:border-white/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-24">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-10 text-black dark:text-white">
                            Let's Architect <br />
                            <span className="italic text-gold">Your Legacy.</span>
                        </h2>
                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group">
                                <div className="w-12 h-12 flex items-center justify-center border border-black/10 dark:border-white/10 rounded-full group-hover:bg-gold group-hover:text-black transition-all text-black dark:text-white">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-black/30 dark:text-white/30 font-bold">Write to us</p>
                                    <p className="text-lg text-black dark:text-white">office@unclerobert.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 group">
                                <div className="w-12 h-12 flex items-center justify-center border border-black/10 dark:border-white/10 rounded-full group-hover:bg-gold group-hover:text-black transition-all text-black dark:text-white">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-black/30 dark:text-white/30 font-bold">General Inquiries</p>
                                    <p className="text-lg text-black dark:text-white">+44 (0) 20 7946 0958</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 group">
                                <div className="w-12 h-12 flex items-center justify-center border border-black/10 dark:border-white/10 rounded-full group-hover:bg-gold group-hover:text-black transition-all text-black dark:text-white">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-black/30 dark:text-white/30 font-bold">Visit us</p>
                                    <p className="text-lg text-black dark:text-white">22 Curzon St, London W1J 7RF</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass p-12 rounded-3xl bg-white/50 dark:bg-white/5 shadow-xl dark:shadow-none border border-black/5 dark:border-white/5">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-black/40 dark:text-white/40 mb-2 block font-bold">Full Name</label>
                                    <input type="text" className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/5 dark:border-white/10 p-4 focus:border-gold outline-none transition-colors text-black dark:text-white" placeholder="Alex Sterling" />
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase tracking-widest text-black/40 dark:text-white/40 mb-2 block font-bold">Email Address</label>
                                    <input type="email" className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/5 dark:border-white/10 p-4 focus:border-gold outline-none transition-colors text-black dark:text-white" placeholder="alex@company.com" />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] uppercase tracking-widest text-black/40 dark:text-white/40 mb-2 block font-bold">Subject</label>
                                <select className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/5 dark:border-white/10 p-4 focus:border-gold outline-none transition-colors text-black/40 dark:text-white/40">
                                    <option>Strategic Audit</option>
                                    <option>Growth Roadmap</option>
                                    <option>C-Suite Advisory</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-[10px] uppercase tracking-widest text-black/40 dark:text-white/40 mb-2 block font-bold">Message</label>
                                <textarea rows={4} className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/5 dark:border-white/10 p-4 focus:border-gold outline-none transition-colors text-black dark:text-white" placeholder="Briefly describe your challenge..." />
                            </div>
                            <button className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-gold dark:hover:bg-gold transition-all">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-12 border-t border-black/10 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <Link href="/" className="text-2xl font-serif font-bold tracking-tight text-black dark:text-white">
                        Uncle Robert<span className="text-gold">.</span>
                    </Link>

                    <div className="flex gap-8">
                        <Link href="#" className="text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors"><Linkedin size={18} /></Link>
                        <Link href="#" className="text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors"><Twitter size={18} /></Link>
                        <Link href="#" className="text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors"><Instagram size={18} /></Link>
                    </div>

                    <p className="text-[10px] uppercase tracking-widest text-black/20 dark:text-white/20 font-bold">
                        © 1996 - 2026 Uncle Robert Consultancy. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
