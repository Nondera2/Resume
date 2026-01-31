"use client";

import { motion } from "framer-motion";
import { skillsData } from "@/lib/data";
import { CheckCircle2, Cpu, TrendingUp, Users, Monitor } from "lucide-react";

const SkillCategory = ({ title, skills, icon: Icon, colorClass }: { title: string, skills: string[], icon: any, colorClass: string }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 md:p-8"
    >
        <div className={`flex items-center gap-3 mb-6 ${colorClass}`}>
            <Icon size={28} />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
        </div>
        <div className="flex flex-wrap gap-3">
            {skills.map((skill, idx) => (
                <span
                    key={idx}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 shadow-sm"
                >
                    {skill}
                </span>
            ))}
        </div>
    </motion.div>
);

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-white dark:bg-slate-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Expertise</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-slate-900 dark:text-white">Technical & Professional Skills</h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <SkillCategory
                        title="Financial & Analytical"
                        skills={skillsData.financial}
                        icon={TrendingUp}
                        colorClass="text-green-600 dark:text-green-400"
                    />

                    <SkillCategory
                        title="Vibe Coding & AI Automation"
                        skills={skillsData.vibeCoding}
                        icon={Cpu}
                        colorClass="text-purple-600 dark:text-purple-400"
                    />

                    <SkillCategory
                        title="Technical & Digital"
                        skills={skillsData.technical}
                        icon={Monitor}
                        colorClass="text-blue-600 dark:text-blue-400"
                    />

                    <SkillCategory
                        title="Soft Skills"
                        skills={skillsData.soft}
                        icon={Users}
                        colorClass="text-orange-500 dark:text-orange-400"
                    />
                </div>
            </div>
        </section>
    );
};

export default Skills;
