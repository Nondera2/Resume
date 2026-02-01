"use client";

import { motion } from "framer-motion";
import { TrendingUp, Code, Calculator } from "lucide-react";
import Link from "next/link";
import { personalData, navLinks } from "@/lib/data";

const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-50/50 dark:bg-slate-950/50">
            {/* Background Decorative Elements */}
            <div className="absolute top-20 left-10 md:left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 md:right-20 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-sm font-medium mb-6">
                        Economics • Finance • Tech
                    </span>

                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-slate-900 dark:text-white">
                        Hi, I'm <span className="text-blue-600">{personalData.name}</span>
                    </h1>

                    <p className="text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
                        {personalData.role}
                        <span className="block mt-2 text-lg text-slate-500 font-normal">
                            {personalData.subRole}
                        </span>
                    </p>

                    <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Bridging the gap between <strong>financial analysis</strong> and <strong>workflow automation</strong>.
                        Leveraging AI and data-driven insights to make smarter investment decisions.
                    </p>

                    <div className="flex flex-col items-center gap-6">
                        {/* Navigation Links moved here */}
                        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="px-5 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800 hover:border-blue-400 dark:hover:border-blue-500 text-slate-600 dark:text-slate-300 transition-all text-sm font-medium shadow-sm hover:shadow-md"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        {/* View Profile Button */}
                        <Link
                            href="#about"
                            className="px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all shadow-lg hover:shadow-blue-500/25 inline-flex items-center justify-center mt-2"
                        >
                            View Profile
                        </Link>
                    </div>
                </motion.div>

                {/* Floating Icons representing skills */}
                <motion.div
                    className="absolute -z-10 opacity-30 top-1/4 left-1/4"
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    <TrendingUp size={48} className="text-blue-400" />
                </motion.div>

                <motion.div
                    className="absolute -z-10 opacity-30 bottom-1/3 right-1/4"
                    animate={{ y: [0, 20, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                    <Code size={48} className="text-indigo-400" />
                </motion.div>

                <motion.div
                    className="absolute -z-10 opacity-30 top-1/3 right-1/6"
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                    <Calculator size={40} className="text-slate-400" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
