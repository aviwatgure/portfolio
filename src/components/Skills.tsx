import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Database, Code, LayoutTemplate } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: "AI & Machine Learning",
            icon: <LineChart className="w-6 h-6 text-primary" />,
            skills: ["LangChain", "RAG Architecture", "Streamlit", "Python", "Scikit-Learn", "Predictive Modeling"],
            gradient: "from-primary/20 via-primary/5 to-transparent",
            borderColor: "border-primary/30"
        },
        {
            title: "Visualization & BI",
            icon: <LayoutTemplate className="w-6 h-6 text-secondary" />,
            skills: ["Power BI", "Tableau", "Excel", "Data Storytelling", "Dashboard Design", "Power Apps", "Power Automate", "Power Pages", "Copilot Studio"],
            gradient: "from-secondary/20 via-secondary/5 to-transparent",
            borderColor: "border-secondary/30"
        },
        {
            title: "Architecture & Data",
            icon: <Database className="w-6 h-6 text-[#00E5FF]" />,
            skills: ["Advanced SQL", "Google Cloud", "ETL Pipelines", "Git/GitHub", "Big Data", "Data Wrangling"],
            gradient: "from-[#00E5FF]/20 via-[#00E5FF]/5 to-transparent",
            borderColor: "border-[#00E5FF]/30"
        },
        {
            title: "AI Automation",
            icon: <Code className="w-6 h-6 text-primary" />,
            skills: ["MCP", "Claude AI", "VS Code", "AI Workflows", "Prompt Engineering", "Agentic AI"],
            gradient: "from-primary/20 via-primary/5 to-transparent",
            borderColor: "border-primary/30"
        },
        {
            title: "Strategic Mindset",
            icon: <Code className="w-6 h-6 text-white" />,
            skills: ["Startup Scaling", "AI Strategy", "Problem Solving", "Strategic Leadership"],
            gradient: "from-white/10 via-white/5 to-transparent",
            borderColor: "border-white/20"
        }
    ];

    return (
        <section id="skills" className="relative py-32 bg-[#0B0F19] overflow-hidden">
            <div className="container relative z-10 mx-auto px-6 max-w-7xl">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black font-heading mb-6"
                    >
                        Analytical Toolkit
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto"
                    >
                        Let's collaborate on transforming your complex datasets into strategic assets or discuss the future of intelligence.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 relative">
                    {/* Decorative glowing orb in center */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 border border-primary/20 border-dashed rounded-full animate-[spin_40s_linear_infinite] hidden md:block" />

                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative z-10 group overflow-hidden rounded-3xl border ${category.borderColor} bg-white/[0.02] backdrop-blur-xl p-8 hover:bg-white/[0.04] transition-all duration-500`}
                        >
                            {/* Background Gradient */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                                        {category.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold font-heading text-white">{category.title}</h3>
                                </div>

                                <div className="flex flex-wrap gap-3 mt-auto">
                                    {category.skills.map(skill => (
                                        <motion.span
                                            key={skill}
                                            whileHover={{ scale: 1.1, backgroundColor: "rgba(0, 245, 255, 0.1)", borderColor: "rgba(0, 245, 255, 0.3)", color: "#00F5FF" }}
                                            className="px-4 py-2 rounded-full text-sm font-medium bg-[#0B0F19] border border-white/10 text-gray-300 group-hover:border-white/20 transition-all cursor-default"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
