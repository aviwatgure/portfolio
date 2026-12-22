import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Code2, Database, BrainCircuit, ArrowRight } from 'lucide-react';
import avinashImg from '../../avinash.jpeg';

// ─── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => {
    const { scrollY } = useScroll();
    const yParallax = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity   = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="relative h-screen flex flex-col justify-center overflow-hidden">

            {/* Main content */}
            <div className="container relative z-10 mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="flex flex-col gap-6"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-md">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                <span className="text-sm text-primary tracking-wider uppercase font-medium">Power BI Developer & AI Engineer</span>
                            </div>
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading tracking-tighter leading-[1.1]">
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">AVINASH</span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">WATGURE</span>
                        </h1>

                        <p className="text-lg md:text-xl text-muted-foreground max-w-xl font-light leading-relaxed">
                            Power BI Developer & AI Engineer at{' '}
                            <span className="text-white font-medium">Valentiz Ventures</span>. I specialize in Power BI and Data Analytics, bridging the gap between raw data and strategic business intelligence.
                        </p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="flex flex-col sm:flex-row gap-6 pt-10"
                        >
                            <motion.a
                                href="https://github.com/aviwatgure"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,245,255,0.3)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-5 rounded-2xl bg-primary text-black font-black text-lg hover:bg-white transition-colors flex items-center justify-center gap-3 group"
                            >
                                View Projects
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </motion.a>
                            <motion.button
                                onClick={() => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-5 rounded-2xl bg-white/5 text-white font-bold text-lg border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all"
                            >
                                Explore My Journey
                            </motion.button>
                        </motion.div>

                        <motion.div
                            className="mt-12 flex gap-8 items-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                        >
                            {[["5+", "Tech Domains", "text-primary"], ["15+", "Data Insights", "text-secondary"], ["10+", "Projects", "text-[#00F5FF]"]].map(([num, label, cls], i) => (
                                <React.Fragment key={label}>
                                    {i > 0 && <div className="w-px h-10 bg-white/10" />}
                                    <div className="flex flex-col">
                                        <span className={`text-3xl font-bold font-heading ${cls}`}>{num}</span>
                                        <span className="text-xs text-muted-foreground uppercase tracking-widest">{label}</span>
                                    </div>
                                </React.Fragment>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right — Avatar */}
                    <motion.div
                        style={{ y: yParallax, opacity }}
                        className="hidden lg:flex justify-center items-center relative"
                    >
                        <div className="relative w-full aspect-square max-w-[500px]">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1.2 }}
                                className="relative z-20 w-full h-full rounded-3xl overflow-hidden border border-white/10 border-glow"
                            >
                                <img src={avinashImg} alt="Avinash Watgure" className="w-full h-full object-cover object-top" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-60" />
                            </motion.div>

                            {/* Decorative rings */}
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-0 rounded-full border border-white/5 border-dashed" />
                            <motion.div animate={{ rotate: -360 }} transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-10 rounded-full border border-primary/20 border-dotted" />

                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-primary/30 to-secondary/30 blur-3xl animate-pulse" />
                            </div>


                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll cue */}
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Scroll to Discover</span>
                <motion.div animate={{ y: [0,10,0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
                    <ChevronDown className="w-5 h-5 text-primary opacity-50" />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
