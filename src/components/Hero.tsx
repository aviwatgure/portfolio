import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Code2, Database, BrainCircuit, ArrowRight } from 'lucide-react';

const GITHUB_AVATAR = 'https://github.com/aviwatgure.png';

// ─── Skill Data ──────────────────────────────────────────────────────────────
const floatingSkills = [
    { name: "Power BI",       icon: "https://cdn.simpleicons.org/powerbi/F2C811",                                     color: "#F2C811", bg: "rgba(242,200,17,0.10)",  border: "rgba(242,200,17,0.30)",  duration: 28, delay: 0   },
    { name: "Power Apps",     icon: "https://cdn.simpleicons.org/microsoftpowerapps/9B59B6",                          color: "#9B59B6", bg: "rgba(116,39,116,0.10)",  border: "rgba(155,89,182,0.30)", duration: 34, delay: 0.8 },
    { name: "Power Automate", icon: "https://cdn.simpleicons.org/microsoftpowerautomate/4D8DFF",                      color: "#4D8DFF", bg: "rgba(0,102,255,0.10)",   border: "rgba(77,141,255,0.30)", duration: 30, delay: 1.5 },
    { name: "Power Pages",    icon: "https://cdn.simpleicons.org/microsoftsharepoint/00B0F0",                         color: "#00B0F0", bg: "rgba(0,176,240,0.10)",   border: "rgba(0,176,240,0.30)", duration: 38, delay: 0.3 },
    { name: "Copilot Studio", icon: "https://cdn.simpleicons.org/microsoftazure/258FFA",                              color: "#258FFA", bg: "rgba(37,143,250,0.10)",  border: "rgba(37,143,250,0.30)", duration: 29, delay: 2.1 },
    { name: "Claude AI",      icon: "https://cdn.simpleicons.org/anthropic/CC785C",                                   color: "#CC785C", bg: "rgba(204,120,92,0.10)",  border: "rgba(204,120,92,0.30)", duration: 32, delay: 0.5 },
    { name: "MCP",            icon: "https://cdn.simpleicons.org/openai/00F5FF",                                      color: "#00F5FF", bg: "rgba(0,245,255,0.10)",   border: "rgba(0,245,255,0.30)", duration: 25, delay: 1.2 },
    { name: "Python",         icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "#3776AB", bg: "rgba(55,118,171,0.10)",  border: "rgba(55,118,171,0.30)", duration: 36, delay: 0.7 },
    { name: "LangChain",      icon: "https://cdn.simpleicons.org/langchain/1BCC6F",                                   color: "#1BCC6F", bg: "rgba(27,204,111,0.10)",  border: "rgba(27,204,111,0.30)", duration: 26, delay: 1.9 },
    { name: "VS Code",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", color: "#007ACC", bg: "rgba(0,122,204,0.10)",   border: "rgba(0,122,204,0.30)", duration: 35, delay: 0.1 },
    { name: "SQL",            icon: "https://cdn.simpleicons.org/mysql/F29111",                                       color: "#F29111", bg: "rgba(242,145,17,0.10)",  border: "rgba(242,145,17,0.30)", duration: 30, delay: 1.1 },
    { name: "Tableau",        icon: "https://cdn.simpleicons.org/tableau/E97627",                                     color: "#E97627", bg: "rgba(233,118,39,0.10)",  border: "rgba(233,118,39,0.30)", duration: 40, delay: 0.4 },
    { name: "Streamlit",      icon: "https://cdn.simpleicons.org/streamlit/FF4B4B",                                   color: "#FF4B4B", bg: "rgba(255,75,75,0.10)",   border: "rgba(255,75,75,0.30)", duration: 27, delay: 1.7 },
    { name: "Scikit-Learn",   icon: "https://cdn.simpleicons.org/scikitlearn/F7931E",                                 color: "#F7931E", bg: "rgba(247,147,30,0.10)",  border: "rgba(247,147,30,0.30)", duration: 33, delay: 2.5 },
];

// ─── Seeded pseudo-random path generator ─────────────────────────────────────
function seeded(seed: number) {
    let s = seed;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

const PATHS = floatingSkills.map((_, i) => {
    const rng = seeded(i * 137 + 42);
    const W = 1000; // x spread (px from hero center) — wider
    const H = 460;  // y spread — taller
    // 6 random waypoints, then close back to first
    const pts = Array.from({ length: 6 }, () => ({
        x: (rng() - 0.5) * 2 * W,
        y: (rng() - 0.5) * 2 * H,
    }));
    pts.push(pts[0]);
    return { xs: pts.map(p => p.x), ys: pts.map(p => p.y) };
});

// ─── FloatingBadge ────────────────────────────────────────────────────────────
type BadgeProps = { skill: typeof floatingSkills[0]; index: number };

const FloatingBadge: React.FC<BadgeProps> = ({ skill, index }) => {
    const path = PATHS[index];
    return (
        <motion.div
            className="absolute top-1/2 left-1/2 hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl select-none pointer-events-none"
            style={{
                backgroundColor: skill.bg,
                border: `1px solid ${skill.border}`,
                backdropFilter: "blur(10px)",
                boxShadow: `0 6px 24px ${skill.bg}`,
                zIndex: 5,
                willChange: "transform",
            }}
            initial={{ opacity: 0, scale: 0.3, x: path.xs[0], y: path.ys[0] }}
            animate={{
                opacity: 1,
                scale: 1,
                x: path.xs,
                y: path.ys,
            }}
            transition={{
                opacity: { delay: skill.delay, duration: 1 },
                scale: { delay: skill.delay, duration: 1, type: 'spring', stiffness: 100 },
                x: { delay: skill.delay, duration: skill.duration, repeat: Infinity, ease: 'linear' },
                y: { delay: skill.delay, duration: skill.duration * 1.15, repeat: Infinity, ease: 'linear' },
            }}
        >
            <img
                src={skill.icon}
                alt={skill.name}
                width={22}
                height={22}
                className="rounded-sm flex-shrink-0"
                style={{ filter: `drop-shadow(0 0 5px ${skill.color}88)` }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <span className="text-xs font-bold whitespace-nowrap" style={{ color: skill.color }}>
                {skill.name}
            </span>
        </motion.div>
    );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => {
    const { scrollY } = useScroll();
    const yParallax = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity   = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="relative h-screen flex flex-col justify-center overflow-hidden">

            {/* Floating Skill Badges — random looping paths */}
            {floatingSkills.map((skill, i) => (
                <FloatingBadge key={skill.name} skill={skill} index={i} />
            ))}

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
                                <img src={GITHUB_AVATAR} alt="Avinash Watgure GitHub Avatar" className="w-full h-full object-cover object-top" />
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
