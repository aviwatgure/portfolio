import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Download, BookOpen, Rocket, Users, Target, Zap, ShieldCheck } from 'lucide-react';

const certifications = [
    {
        id: "01",
        title: "Google Data Analytics Professional",
        provider: "Google",
        description: "Comprehensive data analytics certification covering data cleaning, analysis, and visualization using Google tools and methodologies.",
        tags: ["Data Analysis", "Google Analytics", "SQL", "R Programming", "Data Visualization"],
        icon: <Award className="w-6 h-6 text-primary" />,
        link: "https://www.linkedin.com/in/avinashwatgure/", // Corrected link
        color: "from-blue-500/20"
    },
    {
        id: "02",
        title: "IBM Data Science Professional",
        provider: "IBM",
        description: "Professional certification in data science covering machine learning, Python programming, and statistical analysis.",
        tags: ["Python", "Machine Learning", "Statistics", "Data Science", "Jupyter"],
        icon: <Award className="w-6 h-6 text-secondary" />,
        link: "#",
        color: "from-primary/20"
    },
    {
        id: "03",
        title: "Introduction to AI - IBM Certification",
        provider: "IBM",
        description: "Foundational course in AI covering machine learning, neural networks, and various artificial intelligence applications.",
        tags: ["Artificial Intelligence", "Machine Learning", "Neural Networks", "AI Applications"],
        icon: <Award className="w-6 h-6 text-[#00F5FF]" />,
        link: "#",
        color: "from-[#00F5FF]/20"
    },
    {
        id: "04",
        title: "Google Cloud LLM Certification",
        provider: "Google Cloud",
        description: "Specialized certification in Large Language Models and Google Cloud AI services for advanced AI applications.",
        tags: ["Large Language Models", "Google Cloud", "AI/ML", "Cloud Computing", "NLP"],
        icon: <Award className="w-6 h-6 text-white" />,
        link: "#",
        color: "from-white/10"
    },
    {
        id: "05",
        title: "Deloitte Job Simulation",
        provider: "Deloitte",
        description: "Practical data analysis certification through Deloitte's job simulation program, focusing on real-world business scenarios.",
        tags: ["Business Analytics", "Data Analysis", "Problem Solving", "Stakeholder Communication"],
        icon: <Award className="w-6 h-6 text-primary" />,
        link: "#",
        color: "from-primary/20"
    },
    {
        id: "06",
        title: "Accenture Internship Certificate",
        provider: "Accenture",
        description: "Professional internship certification from Accenture, demonstrating practical experience in consulting and data analysis.",
        tags: ["Consulting", "Project Management", "Client Communication", "Data Analysis"],
        icon: <Award className="w-6 h-6 text-secondary" />,
        link: "https://www.linkedin.com/in/avinashwatgure/", // Corrected link
        color: "from-secondary/20"
    }
];

const Certifications = () => {
    return (
        <section id="certifications" className="relative py-32 bg-[#080B14] overflow-hidden">
            <div className="container relative z-10 mx-auto px-6 max-w-7xl">
                
                {/* Section Header */}
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
                    >
                        <ShieldCheck className="w-4 h-4 text-primary" />
                        <span className="text-sm font-bold tracking-widest uppercase text-primary">Accreditations</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-6xl font-black font-heading mb-6 text-white"
                    >
                        Certifications & Achievements
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-muted-foreground max-w-3xl mx-auto font-light"
                    >
                        Professional certifications and achievements that demonstrate my expertise in data science, 
                        analytics, and artificial intelligence across various platforms.
                    </motion.p>
                </div>

                {/* Certifications Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-primary/50 transition-all duration-500 overflow-hidden flex flex-col h-full"
                        >
                            {/* Hover Gradient */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                            
                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                                        {cert.icon}
                                    </div>
                                    <span className="text-sm font-mono text-gray-500">#{cert.id}</span>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                                    {cert.title}
                                </h3>
                                
                                <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
                                    {cert.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {cert.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 text-gray-400 border border-white/10">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-auto">
                                    <motion.button 
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-black font-bold text-sm"
                                    >
                                        <Download className="w-4 h-4" /> Download
                                    </motion.button>
                                    <motion.a 
                                        href={cert.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 text-white font-bold text-sm border border-white/20 hover:bg-white/20"
                                    >
                                        <ExternalLink className="w-4 h-4" /> View Live
                                    </motion.a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Continuous Learning Section */}
                <div className="p-12 rounded-[3rem] bg-white/[0.02] border border-white/10 mb-32 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -z-10" />
                    <h3 className="text-3xl font-bold text-white mb-12 text-center uppercase tracking-widest">Continuous Learning & Development</h3>
                    
                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            { icon: <BookOpen className="w-8 h-8 text-primary" />, title: "Online Courses", desc: "Coursera, edX, and Udemy certifications in data science and deep learning." },
                            { icon: <Zap className="w-8 h-8 text-secondary" />, title: "Practical Projects", desc: "Building real-world applications and data-driven solutions independently." },
                            { icon: <Users className="w-8 h-8 text-[#00F5FF]" />, title: "Community Engagement", desc: "Active participation in tech communities and AI research forums." }
                        ].map((item, i) => (
                            <motion.div 
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center group"
                            >
                                <div className="mb-6 inline-flex p-5 rounded-3xl bg-white/5 border border-white/10 group-hover:bg-primary/20 transition-colors">
                                    {item.icon}
                                </div>
                                <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-tighter">{item.title}</h4>
                                <p className="text-gray-400 font-light leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* What Makes Me Unique Section */}
                <div className="p-16 rounded-[4rem] bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 relative overflow-hidden text-center">
                    <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/10 blur-[120px] -z-10" />
                    <h3 className="text-4xl font-black text-white mb-8 font-heading">What Makes Me Unique</h3>
                    <p className="text-xl text-gray-400 max-w-4xl mx-auto mb-16 leading-relaxed font-light">
                        My combination of operational experience and analytical expertise allows me to bridge the gap between 
                        technical analysis and practical business applications. <span className="text-white font-medium">I don't just analyze data—I understand the operational context behind it.</span>
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { count: "15+", label: "Technical Skills" },
                            { count: "2+", label: "Years Experience" },
                            { count: "10+", label: "Projects Completed" },
                            { count: "4", label: "Industries" }
                        ].map((stat, i) => (
                            <motion.div 
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-col items-center"
                            >
                                <span className="text-5xl font-black font-heading text-primary mb-2 text-glow">{stat.count}</span>
                                <span className="text-sm font-bold uppercase tracking-widest text-gray-500">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Certifications;
