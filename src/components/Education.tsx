"use client";

import { motion } from "framer-motion";
import { educationData } from "@/lib/data";
import { GraduationCap, Calendar } from "lucide-react";

const Education = () => {
    return (
        <section id="education" className="py-20 bg-slate-50 dark:bg-slate-950">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-bold mb-12 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="w-8 h-1 bg-blue-600 rounded-full inline-block"></span>
                        Education
                    </h2>

                    <div className="space-y-8">
                        {educationData.map((edu, index) => (
                            <div
                                key={index}
                                className="relative pl-8 md:pl-0"
                            >
                                {/* Timeline line for mobile visual structure */}
                                <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 md:hidden"></div>

                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 p-6 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 md:hover:border-blue-200 transition-colors">
                                    <div className="flex gap-4">
                                        <div className="hidden md:flex flex-shrink-0 w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-lg items-center justify-center text-blue-600 dark:text-blue-400">
                                            <GraduationCap size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{edu.institution}</h3>
                                            <p className="text-lg text-blue-600 dark:text-blue-400 font-medium">{edu.degree}</p>
                                            {edu.gpa && (
                                                <p className="text-slate-500 dark:text-slate-400 mt-1">GPA: <span className="font-semibold text-slate-700 dark:text-slate-300">{edu.gpa}</span></p>
                                            )}
                                            {edu.description && (
                                                <p className="text-sm text-slate-400 mt-2 italic">{edu.description}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm font-medium whitespace-nowrap bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-full self-start">
                                        <Calendar size={14} className="mr-2" />
                                        {edu.year}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Education;
