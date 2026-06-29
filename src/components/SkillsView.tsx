import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Brain, Code, Wrench, Zap, Shield, Smartphone, Terminal, Server, Cloud, GitBranch } from 'lucide-react';

interface SkillItem {
  name: string;
  percent: number;
}

export default function SkillsView() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Small delay to trigger the progress bar animation after mount
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const expertiseSkills: SkillItem[] = [
    { name: 'Desarrollo Web', percent: 95 },
    { name: 'Cloud Architecture', percent: 85 },
    { name: 'Diseño UI/UX', percent: 80 },
    { name: 'IA & Machine Learning', percent: 70 },
  ];

  const languages = [
    'JavaScript (ES6+)',
    'TypeScript',
    'Python',
    'HTML5/CSS3'
  ];

  const frameworks = [
    { name: 'Next.js / React', icon: Terminal },
    { name: 'Node.js', icon: Server },
    { name: 'Docker', icon: Server },
    { name: 'AWS', icon: Cloud },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full py-8"
      id="skills-view"
    >
      {/* Floating background gradient light */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-container/5 blur-[120px] rounded-full -z-10 animate-pulse pointer-events-none"></div>

      {/* Header Section */}
      <header className="mb-16">
        <h1 className="font-display text-4xl font-extrabold text-on-background mb-4 glow-text tracking-tight uppercase">
          Technical Stack
        </h1>
        <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          My architectural toolkit for building resilient, scalable, and human-centric software solutions. From frontend polish to distributed cloud infrastructure.
        </p>
      </header>

      {/* Bento Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Expertise (Bento Large) */}
        <section className="lg:col-span-7 flex flex-col h-full">
          <div className="glass-card rounded-xl p-8 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Brain className="w-6 h-6 text-primary-container" />
                <h2 className="font-headline-md text-2xl font-bold text-on-surface uppercase tracking-tight">
                  Expertise
                </h2>
              </div>

              <div className="space-y-10">
                {expertiseSkills.map((skill) => (
                  <div key={skill.name} className="skill-container">
                    <div className="flex justify-between items-end mb-3 select-none">
                      <span className="font-label-md text-sm text-on-surface font-semibold uppercase tracking-wider">
                        {skill.name}
                      </span>
                      <span className="font-code text-sm text-primary-container font-extrabold">
                        {skill.percent}%
                      </span>
                    </div>

                    {/* Progress Track */}
                    <div className="h-2.5 w-full bg-surface-container rounded-full overflow-hidden border border-outline-variant/10">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: animate ? `${skill.percent}%` : 0 }}
                        transition={{ duration: 1.5, ease: [0.1, 0.7, 0.1, 1.0] }}
                        className="h-full bg-gradient-to-r from-primary-container to-primary-fixed shadow-[0_0_12px_rgba(0,240,255,0.4)] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Micro details indicator */}
            <div className="mt-8 pt-4 border-t border-outline-variant/15 text-[11px] font-mono text-on-surface-variant/50 select-none">
              METRIC LOG: PROEFFICENCY ASSESSED ANNUALLY VIA MULTI-CLUSTER TESTING
            </div>
          </div>
        </section>

        {/* Right Column: Languages & Tools */}
        <section className="lg:col-span-5 flex flex-col gap-6 h-full">
          
          {/* Lenguajes Card */}
          <div className="glass-card rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Code className="w-5 h-5 text-secondary" />
              <h2 className="font-headline-md text-xl font-bold text-on-surface uppercase tracking-tight">
                Lenguajes
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {languages.map((lang) => (
                <div 
                  key={lang}
                  className="skill-chip px-4 py-2.5 bg-surface-variant/20 border border-outline-variant/40 hover:border-primary-container hover:bg-primary-container/10 hover:text-primary-container rounded-lg font-label-md text-xs font-semibold flex items-center gap-2 cursor-default transition-all duration-300"
                >
                  <span className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_8px_#00f0ff]"></span>
                  <span>{lang}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Frameworks & Herramientas Card */}
          <div className="glass-card rounded-xl p-8 flex-grow">
            <div className="flex items-center gap-3 mb-6">
              <Wrench className="w-5 h-5 text-tertiary-fixed-dim" />
              <h2 className="font-headline-md text-xl font-bold text-on-surface uppercase tracking-tight">
                Frameworks &amp; Herramientas
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {frameworks.map((fw) => {
                const Icon = fw.icon;
                return (
                  <div 
                    key={fw.name}
                    className="skill-chip p-4 rounded-xl flex flex-col gap-2 bg-surface-variant/20 border border-outline-variant/40 hover:border-primary-container hover:bg-primary-container/10 hover:text-primary-container transition-all duration-300 cursor-default"
                  >
                    <Icon className="w-5 h-5 text-primary-container" />
                    <span className="font-label-md text-xs font-bold uppercase tracking-wider">{fw.name}</span>
                  </div>
                );
              })}

              {/* Version Control Full-width card */}
              <div className="skill-chip p-4 rounded-xl flex items-center gap-3 col-span-2 bg-surface-variant/20 border border-outline-variant/40 hover:border-primary-container hover:bg-primary-container/10 hover:text-primary-container transition-all duration-300 cursor-default">
                <GitBranch className="w-5 h-5 text-primary-container shrink-0" />
                <div className="flex flex-col">
                  <span className="font-label-md text-xs font-extrabold uppercase tracking-widest">Git Version Control</span>
                  <span className="text-[10px] text-on-surface-variant/60 font-mono mt-0.5">Distributed branching, actions CI/CD, semantic releases</span>
                </div>
              </div>
            </div>
          </div>

        </section>

      </div>

      {/* Secondary Skills / Methodology Section */}
      <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Performance First Card */}
        <div className="glass-card p-6 rounded-xl text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary-container/10 border border-primary-container/25 flex items-center justify-center text-primary-container mb-2 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="font-label-md text-sm font-bold uppercase tracking-wider text-on-surface">
            Performance First
          </h3>
          <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
            Engineering for speed, ensuring sub-second response times, aggressive caching, and high efficiency across global container deployments.
          </p>
        </div>

        {/* Secure by Design Card */}
        <div className="glass-card p-6 rounded-xl text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-secondary-container/10 border border-secondary/25 flex items-center justify-center text-secondary mb-2 shadow-[0_0_15px_rgba(78,222,163,0.1)]">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="font-label-md text-sm font-bold uppercase tracking-wider text-on-surface">
            Secure by Design
          </h3>
          <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
            Implementing zero-trust networking principles, automated threat checks, and robust TLS/gRPC encryption protocols from day one.
          </p>
        </div>

        {/* Fluid UX Card */}
        <div className="glass-card p-6 rounded-xl text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-tertiary-container/10 border border-tertiary-fixed-dim/25 flex items-center justify-center text-tertiary-fixed-dim mb-2 shadow-[0_0_15px_rgba(192,193,255,0.1)]">
            <Smartphone className="w-5 h-5" />
          </div>
          <h3 className="font-label-md text-sm font-bold uppercase tracking-wider text-on-surface">
            Fluid UX
          </h3>
          <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
            Crafting adaptive, highly-inclusive responsive interfaces that feel entirely natural on every device form factor, screen, and browser.
          </p>
        </div>

      </section>
    </motion.div>
  );
}
