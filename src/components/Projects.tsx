import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import hotelBookingImg from '../assets/hotel_booking.png';

const projects = [
    {
        id: 1,
        title: "EDA Automation App",
        description: "A Streamlit-powered tool that automates exploratory data analysis, featuring intelligent data profiling and visualization.",
        tech: ["Python", "Streamlit", "Pandas", "Plotly"],
        outcome: "Automated manual data cleaning and profiling tasks by 90%.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070",
        color: "from-primary/20",
        demoLink: "https://github.com/aviwatgure",
        repoLink: "https://github.com/aviwatgure"
    },
    {
        id: 2,
        title: "Parsona AI Chatbot",
        description: "An empathetic AI digital persona built using LangChain and RAG for providing mental health support through philosophical dialogue.",
        tech: ["LangChain", "RAG", "OpenAI", "Python"],
        outcome: "Created a scalable digital support persona for empathetic conversation.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2070",
        color: "from-secondary/20",
        demoLink: "https://github.com/aviwatgure",
        repoLink: "https://github.com/aviwatgure"
    },
    {
        id: 3,
        title: "SpaceX Falcon 9 Prediction",
        description: "Machine learning model to predict successful first-stage landings of the Falcon 9 rocket.",
        tech: ["Python", "Machine Learning", "Scikit-Learn"],
        outcome: "Precise landing forecasting using historical data patterns.",
        image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=2070",
        color: "from-blue-500/20",
        demoLink: "https://github.com/aviwatgure",
        repoLink: "https://github.com/aviwatgure"
    },
    {
        id: 4,
        title: "Hotel Booking Analysis",
        description: "Python analysis of booking patterns, customer behavior, and revenue optimization strategies.",
        tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
        outcome: "Identified key drivers for cancellations and improved revenue forecasting.",
        image: hotelBookingImg,
        color: "from-primary/20",
        demoLink: "https://github.com/aviwatgure",
        repoLink: "https://github.com/aviwatgure"
    },
    {
        id: 5,
        title: "Bank Loan Risk Analysis",
        description: "Power BI dashboard mapping out loan approval patterns and assessing credit risk factors.",
        tech: ["Power BI", "SQL", "Data Modeling"],
        outcome: "Automated risk assessment visualization for financial decision making.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070",
        color: "from-secondary/20",
        demoLink: "https://github.com/aviwatgure",
        repoLink: "https://github.com/aviwatgure"
    },
    {
        id: 6,
        title: "E-commerce Dynamics",
        description: "Analyzing sales performance and customer purchasing trends to maximize retail growth.",
        tech: ["Power BI", "Excel", "Data Wrangling"],
        outcome: "Sales trend identification and inventory optimization.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2015",
        color: "from-green-500/20",
        demoLink: "https://github.com/aviwatgure",
        repoLink: "https://github.com/aviwatgure"
    }
];

const Projects = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section className="relative py-32 bg-[#080B14]" ref={containerRef}>
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-black font-heading mb-6"
                        >
                            Proven Impact
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-muted-foreground max-w-2xl"
                        >
                            Decoding complex datasets into actionable business intelligence. Here are some of the key problems I've solved.
                        </motion.p>
                    </div>
                    <motion.a
                        href="https://github.com/aviwatgure" // Corrected link
                        target="_blank"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-2 text-primary hover:text-white transition-colors group font-bold"
                    >
                        View All on GitHub
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </motion.a>
                </div>

                <div className="space-y-32">
                    {projects.map((project, index) => {
                        return (
                            <ProjectCard key={project.id} project={project} index={index} />
                        );
                    })}
                </div>

                {/* Final CTA - View All Projects */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 flex flex-col items-center gap-6 text-center"
                >
                    <p className="text-gray-400 text-lg font-light">Want to see more? Explore all my projects on GitHub.</p>
                    <motion.a
                        href="https://github.com/aviwatgure"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0, 245, 255, 0.2)" }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 px-12 py-5 rounded-2xl bg-white/5 border border-white/20 text-white font-black text-lg hover:bg-white/10 hover:border-primary transition-all"
                    >
                        <Github className="w-6 h-6" />
                        View All Projects on GitHub
                        <ArrowRight className="w-5 h-5" />
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
};

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3]);

    const isEven = index % 2 === 0;

    return (
        <motion.div
            ref={cardRef}
            style={{ scale, opacity }}
            className={`relative grid lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}
        >
            {/* Logic to handle alternating layout manually via CSS since grid auto-placement is tricky with reverse */}
            <div className={`space-y-8 ${isEven ? 'order-2 lg:order-1' : 'order-2 lg:order-2'}`}>
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-primary text-sm font-bold tracking-widest uppercase">
                        <span className="w-8 h-px bg-primary/50" />
                        Project 0{project.id}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black font-heading leading-tight text-white group-hover:text-primary transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-lg text-gray-400 leading-relaxed">
                        {project.description}
                    </p>
                </div>

                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
                    <h4 className="text-sm font-semibold text-white mb-2 uppercase tracking-wider">Business Impact</h4>
                    <p className="text-secondary font-medium">{project.outcome}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {project.tech.map((t: string) => (
                        <span key={t} className="px-4 py-1.5 rounded-full text-sm bg-white/5 border border-white/10 text-gray-300">
                            {t}
                        </span>
                    ))}
                </div>

                <div className="flex gap-4 pt-4">
                    <motion.a 
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 245, 255, 0.2)" }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-bold hover:bg-primary transition-colors"
                    >
                        <ExternalLink className="w-4 h-4" /> Live Demo
                    </motion.a>
                    <motion.a 
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, border: "1px solid rgba(255, 255, 255, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-colors border border-white/10"
                    >
                        <Github className="w-4 h-4" /> Source Code
                    </motion.a>
                </div>
            </div>

            <motion.div
                style={{ y }}
                className={`relative aspect-[4/3] rounded-3xl overflow-hidden group ${isEven ? 'order-1 lg:order-2' : 'order-1 lg:order-1'}`}
            >
                <div className="absolute inset-0 bg-[#0B0F19]/20 group-hover:bg-[#0B0F19]/0 transition-colors duration-700 z-10 mix-blend-overlay" />
                <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} mix-blend-multiply opacity-50 z-10 transition-opacity duration-700 group-hover:opacity-10`} />

                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000 ease-out"
                />

                {/* Glow behind image */}
                <div className="absolute -inset-4 opacity-50 blur-3xl -z-10 bg-gradient-to-br from-primary/30 to-secondary/30 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.div>
        </motion.div>
    );
};

export default Projects;
