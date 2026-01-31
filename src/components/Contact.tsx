"use client";

import { motion } from "framer-motion";
import { personalData } from "@/lib/data";
import { Mail, ArrowRight } from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-blue-600 dark:bg-blue-900 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

            <div className="container mx-auto px-6 relative z-10 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Read to collaborate or hire?</h2>
                    <p className="text-blue-100 text-lg mb-10">
                        Open for internships and opportunities in Finance, FinTech, and Data Analysis.
                        Available from {personalData.objective.split("Jan 10, 2026")[0] || "Jan 10, 2026"}.
                    </p>

                    <a
                        href={`mailto:${personalData.email}`}
                        className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl"
                    >
                        <Mail size={20} />
                        Send me an Email
                        <ArrowRight size={20} />
                    </a>

                    <p className="mt-8 text-blue-200 text-sm">
                        {personalData.email} • {personalData.location}
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
