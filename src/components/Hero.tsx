import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Code2, Database, BrainCircuit, Sparkles, ArrowRight } from 'lucide-react';
import avatarImg from '../assets/avatar.png';

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY,
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section className="relative h-screen flex flex-col justify-center overflow-hidden">
            {/* Interactive Cursor Flare */}
            <motion.div
                className="pointer-events-none fixed left-0 top-0 z-50 h-64 w-64 rounded-full bg-primary/20 blur-[100px] mix-blend-screen"
                animate={{
                    x: mousePosition.x - 128,
                    y: mousePosition.y - 128,
                }}
                transition={{ type: "spring", stiffness: 150, damping: 25, mass: 0.5 }}
            />

            <div className="container relative z-10 mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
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
                            className="flex flex-wrap gap-2"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-md">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                <span className="text-sm text-primary tracking-wider uppercase font-medium">Management Trainee & AI Engineer</span>
                            </div>
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading tracking-tighter leading-[1.1]">
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                                AVINASH
                            </span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">
                                WATGURE
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-muted-foreground max-w-xl font-light leading-relaxed">
                            Management Trainee at <span className="text-white font-medium">Valentiz Ventures</span>. I specialize in Power BI and Data Analytics, bridging the gap between raw data and strategic business intelligence.
                        </p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="flex flex-col sm:flex-row gap-6 pt-10"
                        >
                            <motion.button
                                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 245, 255, 0.3)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-5 rounded-2xl bg-primary text-black font-black text-lg hover:bg-white transition-colors flex items-center justify-center gap-3 group"
                            >
                                View Projects
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </motion.button>
                            <motion.button
                                onClick={() => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })}
                                whileHover={{ scale: 1.05, border: "1px solid rgba(255, 255, 255, 0.4)" }}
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
                            <div className="flex flex-col">
                                <span className="text-3xl font-bold font-heading text-primary">3+</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-widest">Tech Domains</span>
                            </div>
                            <div className="w-px h-10 bg-white/10" />
                            <div className="flex flex-col">
                                <span className="text-3xl font-bold font-heading text-secondary">15+</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-widest">Data Insights</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* New Avatar Section */}
                    <motion.div
                        style={{ y, opacity }}
                        className="hidden lg:flex justify-center items-center relative"
                    >
                        <div className="relative w-full aspect-square max-w-[500px]">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1.2 }}
                                className="relative z-20 w-full h-full rounded-3xl overflow-hidden border border-white/10 border-glow"
                            >
                                <img
                                    src={avatarImg}
                                    alt="Avinash Watgure AI Avatar"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-60" />
                            </motion.div>

                            {/* Decorative nodes */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-0 rounded-full border border-white/5 border-dashed"
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-10 rounded-full border border-primary/20 border-dotted"
                            />

                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-primary/30 to-secondary/30 blur-3xl animate-pulse" />
                            </div>

                            {/* Floating icons */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute top-1/4 left-1/4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl z-30"
                            >
                                <Database className="w-8 h-8 text-primary" />
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 20, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                                className="absolute bottom-1/4 right-1/4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl z-30"
                            >
                                <BrainCircuit className="w-8 h-8 text-secondary" />
                            </motion.div>

                            <motion.div
                                animate={{ x: [0, 20, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                                className="absolute top-1/2 right-10 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl z-30"
                            >
                                <Code2 className="w-8 h-8 text-white" />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Scroll to Discover</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ChevronDown className="w-5 h-5 text-primary opacity-50" />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
