"use client";

import { motion } from "framer-motion";
import { experienceData } from "@/lib/data";
import { Briefcase } from "lucide-react";

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-white dark:bg-slate-900">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-bold mb-12 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="w-8 h-1 bg-blue-600 rounded-full inline-block"></span>
                        Experience
                    </h2>

                    <div className="space-y-8">
                        {experienceData.map((exp, index) => (
                            <div
                                key={index}
                                className="group relative border-l-2 border-slate-200 dark:border-slate-800 pl-8 ml-4 md:ml-0"
                            >
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-white dark:ring-slate-900"></div>

                                <div className="mb-2">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                                        {exp.role}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-x-4 text-sm text-slate-500 dark:text-slate-400 mt-1">
                                        <span className="flex items-center gap-1 font-medium">
                                            <Briefcase size={14} />
                                            {exp.company}
                                        </span>
                                        <span>•</span>
                                        <span>{exp.year}</span>
                                    </div>
                                </div>

                                <ul className="mt-4 space-y-2">
                                    {exp.details.map((detail, i) => (
                                        <li key={i} className="text-slate-600 dark:text-slate-300 flex items-start text-sm md:text-base">
                                            <span className="mr-2 text-slate-400">•</span>
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
