import Link from "next/link";
import { Mail, Github, Linkedin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-6 md:mb-0">
                        <Link
                            href="/"
                            className="text-xl font-bold tracking-tight text-slate-900 dark:text-white"
                        >
                            Pannathon<span className="text-blue-600">.</span>
                        </Link>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            Economics & Investment Student | Vibe Coder
                        </p>
                    </div>

                    <div className="flex space-x-6">
                        <a
                            href="mailto:pannathon.sama@gmail.com"
                            className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                            aria-label="Email"
                        >
                            <Mail size={20} />
                        </a>
                        {/* Placeholders for other social links if added later */}
                        <a
                            href="https://www.linkedin.com/in/pannatong-samanpong-91131a1a0/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href="#"
                            className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                    </div>
                </div>
                <div className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    <p>© {new Date().getFullYear()} Pannathon Samapong. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
