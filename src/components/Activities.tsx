"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { activitiesData } from "@/lib/data";
import { Award, X, ZoomIn } from "lucide-react";
import Image from "next/image";

const Activities = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <section id="activities" className="py-20 bg-slate-50 dark:bg-slate-950">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-bold mb-12 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="w-8 h-1 bg-blue-600 rounded-full inline-block"></span>
                        Activities & Certifications
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {activitiesData.map((activity, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                onClick={() => activity.image && setSelectedImage(activity.image)}
                                className={`
                  bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all group relative
                  ${activity.image ? 'cursor-pointer hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700' : 'hover:border-slate-300 dark:hover:border-slate-700'}
                `}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg text-blue-600 dark:text-blue-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                                        <Award size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                                            {activity.title}
                                        </p>
                                        {activity.image && (
                                            <div className="mt-2 flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                                <ZoomIn size={14} />
                                                View Certificate
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Image Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative max-w-4xl w-full max-h-[90vh] bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
                            >
                                <X size={24} />
                            </button>
                            <div className="relative w-full h-auto max-h-[85vh] overflow-hidden flex items-center justify-center bg-slate-100 dark:bg-slate-800">
                                {/* Using standard img tag for simplicity with arbitrary dimensions, or next/image with logic */}
                                <img
                                    src={selectedImage}
                                    alt="Certificate"
                                    className="max-w-full max-h-[80vh] object-contain"
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Activities;
