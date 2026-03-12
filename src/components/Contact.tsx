import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="relative py-32 bg-[#0B0F19] min-h-screen flex flex-col justify-center overflow-hidden">
            {/* Background visual effects */}
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,_#00F5FF_0%,_transparent_25%)] opacity-20" />
            <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_100%,_#7C3AED_0%,_transparent_25%)] opacity-20" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

            <div className="container relative z-10 mx-auto px-6 max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="flex items-center justify-center gap-2 text-primary font-bold tracking-[0.2em] mb-4 uppercase text-sm">
                        <span className="w-8 h-px bg-primary/50" />
                        Initialization
                        <span className="w-8 h-px bg-primary/50" />
                    </div>
                    <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-black font-heading leading-tight tracking-tighter mb-6 text-white text-glow">
                        READY TO DECODE <br /> THE FUTURE?
                    </h2>
                    <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto">
                        Let's collaborate on transforming your complex datasets into strategic assets or discuss the future of intelligence.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-24">
                    <motion.a
                        href="mailto:aviwatgurenash1999@gmail.com"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.02 }}
                        className="group flex flex-col justify-center items-center p-12 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-primary hover:bg-white/[0.04] transition-all relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                            <Mail className="w-8 h-8 text-white group-hover:text-primary transition-colors" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Email Me</h3>
                        <p className="text-gray-400">aviwatgurenash1999@gmail.com</p>
                    </motion.a>

                    <div className="grid grid-rows-2 gap-8">
                        <motion.a
                            href="https://www.linkedin.com/in/avinashwatgure/" // Corrected link
                            target="_blank" rel="noreferrer"
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02 }}
                            className="group flex items-center justify-between p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-[#0A66C2] hover:bg-white/[0.04] transition-all relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-[#0A66C2]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold text-white mb-1">LinkedIn</h3>
                                <p className="text-sm text-gray-400">Professional Network</p>
                            </div>
                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#0A66C2]/20 group-hover:border-[#0A66C2] transition-colors relative z-10">
                                <Linkedin className="w-5 h-5 text-white group-hover:text-[#0A66C2]" />
                            </div>
                        </motion.a>

                        <motion.a
                            href="https://github.com/aviwatgure" // Corrected link
                            target="_blank" rel="noreferrer"
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className="group flex items-center justify-between p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white hover:bg-white/[0.04] transition-all relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold text-white mb-1">GitHub</h3>
                                <p className="text-sm text-gray-400">Code Repositories</p>
                            </div>
                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/20 group-hover:border-white transition-colors relative z-10">
                                <Github className="w-5 h-5 text-white" />
                            </div>
                        </motion.a>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} Avinash Watgure. All rights reserved.</p>
                    <p className="flex items-center gap-1 mt-4 md:mt-0">
                        Powered by <Send className="w-3 h-3 mx-1" /> Data & Design
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
