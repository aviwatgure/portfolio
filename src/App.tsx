import React, { useEffect } from 'react';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
    useEffect(() => {
        // We could initialize Lenis here if we want deep smooth scrolling,
        // but Native CSS scroll-behavior: smooth works well too.
        document.documentElement.style.scrollBehavior = 'smooth';
    }, []);

    return (
        <div className="relative min-h-screen bg-background text-foreground overflow-hidden font-sans">
            {/* Background abstract elements */}
            <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0B0F19] to-[#0B0F19]"></div>
            <div className="fixed inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>

            <main className="relative z-10">
                <Hero />
                <Journey />
                <Skills />
                <Projects />
                <Certifications />
                <Contact />
            </main>
        </div>
    );
}

export default App;
