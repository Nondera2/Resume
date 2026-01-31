"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/lib/data";
import { BookOpen, TrendingUp, Cpu } from "lucide-react";

const About = () => {
    return (
        <section id="about" className="py-20 bg-white dark:bg-slate-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="w-8 h-1 bg-blue-600 rounded-full inline-block"></span>
                        About Me
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                                {aboutData.summary}
                            </p>
                            <div className="flex flex-col space-y-4">
                                {aboutData.details.map((detail, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <div className="mt-1 min-w-[20px] text-blue-600">
                                            •
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">
                                            {detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                                <BookOpen className="w-8 h-8 text-blue-600 mb-3" />
                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Academic Excellence</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Maintained a GPA of 3.91 while actively participating in financial competitions and seminars.
                                </p>
                            </div>

                            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                                <TrendingUp className="w-8 h-8 text-green-600 mb-3" />
                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Financial Insight</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Focus on investment analysis, portfolio management, and risk assessment strategies.
                                </p>
                            </div>

                            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                                <Cpu className="w-8 h-8 text-indigo-600 mb-3" />
                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Tech Adaptation</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Integrating AI tools for workflow automation and enhanced data analysis capabilities.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
