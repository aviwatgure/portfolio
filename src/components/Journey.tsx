import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Cog, TrendingUp, Users, Sparkles } from 'lucide-react';

const Journey = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

    const timelineEvents = [
        {
            id: 1,
            year: "2020 - 2021",
            title: "Assembly Operator",
            company: "Force Motors",
            icon: <Cog className="w-5 h-5" />,
            description: "Handled engine assembly and quality control checks, maintaining production line efficiency.",
            metrics: ["Precision", "Quality Control"],
            alignment: "left"
        },
        {
            id: 2,
            year: "2021 - 2022",
            title: "PSA Plant Operator",
            company: "Dusters Total Solutions",
            icon: <Briefcase className="w-5 h-5" />,
            description: "Managed oxygen generation plant, monitored gas purity, and handled emergency maintenance.",
            metrics: ["Operations Management", "Maintenance"],
            alignment: "right"
        },
        {
            id: 3,
            year: "2022 - 2024",
            title: "District Coordinator",
            company: "Operations & Leadership",
            icon: <Users className="w-5 h-5" />,
            description: "Leading a 14-member team, focusing on data-driven operations and spearheading data analysis initiatives.",
            metrics: ["Leadership", "Team Mgmt"],
            alignment: "left"
        },
        {
            id: 4,
            year: "2025 - Present",
            title: "Power BI Developer & AI Engineer",
            company: "Valentiz Ventures Services Pvt. Ltd.",
            icon: <TrendingUp className="w-5 h-5" />,
            description: "Building end-to-end Power BI dashboards and AI-driven analytics solutions, bridging industrial operations with intelligent business intelligence.",
            metrics: ["Power BI", "AI Engineering", "Data Analytics"],
            alignment: "right"
        },
        {
            id: 5,
            year: "The Future",
            title: "AI Specialist",
            company: "Innovation & Research",
            icon: <Sparkles className="w-5 h-5" />,
            description: "Dedicated to solving complex industry problems through Generative AI and intelligent automation.",
            metrics: ["Generative AI", "Innovation", "Research"],
            alignment: "center"
        }
    ];

    return (
        <section id="journey" className="relative py-32 bg-[#080B14] overflow-hidden" ref={containerRef}>
            {/* Background elements */}
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
            <div className="absolute top-1/4 -left-64 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />

            <div className="container relative z-10 mx-auto px-6 max-w-5xl">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black font-heading mb-6"
                    >
                        The Journey
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-muted-foreground max-w-2xl mx-auto"
                    >
                        A unique trajectory combining mechanical precision, operational leadership, and deep analytical expertise.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
                    >
                        <GraduationCap className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">B.E. Mechanical Engineering</span>
                    </motion.div>
                </div>

                <div className="relative">
                    {/* Animated SVG Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/5 md:block hidden" />
                    <svg className="absolute left-1/2 top-0 bottom-0 w-10 -translate-x-1/2 h-full md:block hidden overflow-visible z-0" preserveAspectRatio="none">
                        <motion.line
                            x1="50%" y1="0" x2="50%" y2="100%"
                            stroke="currentColor"
                            className="text-primary"
                            strokeWidth="2"
                            strokeDasharray="0 1"
                            style={{ pathLength }}
                        />
                    </svg>

                    <div className="space-y-24 relative z-10">
                        {timelineEvents.map((event, index) => (
                            <motion.div
                                key={event.id}
                                className={`flex flex-col md:flex-row items-center justify-between w-full ${event.alignment === 'right' ? 'md:flex-row-reverse' : ''} ${event.alignment === 'center' ? 'md:flex-col justify-center text-center' : ''}`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                {/* Content Card */}
                                <div className={`w-full ${event.alignment === 'center' ? 'md:w-3/4' : 'md:w-5/12'} backdrop-blur-md bg-[#0B0F19]/80 p-8 rounded-3xl border border-white/10 hover:border-primary/50 transition-colors group relative overflow-hidden`}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                    <div className={`flex items-center gap-4 mb-4 ${event.alignment === 'center' ? 'justify-center' : ''}`}>
                                        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                                            {event.icon}
                                        </div>
                                        <div className={event.alignment === 'center' ? 'text-center' : 'text-left'}>
                                            <span className="text-xs font-bold text-primary tracking-widest uppercase block mb-1">{event.year}</span>
                                            <h3 className="text-xl font-bold text-white">{event.title}</h3>
                                        </div>
                                    </div>

                                    <h4 className="text-sm font-medium text-muted-foreground mb-4">{event.company}</h4>
                                    <p className="text-base text-gray-400 leading-relaxed mb-6">{event.description}</p>

                                    <div className={`flex flex-wrap gap-2 ${event.alignment === 'center' ? 'justify-center' : ''}`}>
                                        {event.metrics.map(metric => (
                                            <span key={metric} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-gray-300">
                                                {metric}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Timeline Node Connector */}
                                {event.alignment !== 'center' && (
                                    <div className="w-10 h-10 absolute left-1/2 -translate-x-1/2 rounded-full bg-[#0B0F19] border-2 border-primary/50 hidden md:flex items-center justify-center z-20">
                                        <div className="w-3 h-3 rounded-full bg-primary" />
                                    </div>
                                )}

                                {/* Empty Spacer */}
                                {event.alignment !== 'center' && (
                                    <div className="w-full md:w-5/12 hidden md:block" />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Journey;
