import React from 'react';
import { motion } from 'motion/react';
import { ActiveTab } from '../types';
import { ArrowRight, Terminal, Layers, Code, Database, Sparkles } from 'lucide-react';

interface HomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function HomeView({ setActiveTab }: HomeViewProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full overflow-hidden"
      id="home-view"
    >
      {/* Background radial gradients */}
      <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-primary-container/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-secondary-container/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center pt-8 pb-16 md:pb-24">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            {/* Blinking Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/50 mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
              </span>
              <span className="font-label-md text-xs text-secondary font-bold tracking-wider uppercase">
                DISPONIBLE PARA PROYECTOS
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 text-on-background tracking-tighter font-extrabold leading-none">
              Desarrolladora Web <span className="text-primary-fixed-dim text-glow font-bold">Senior</span> con 12 años de experiencia
            </h1>

            {/* Subtext */}
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-xl mb-10 leading-relaxed font-normal">
              Transformando ideas complejas en soluciones digitales de alto impacto. Especializada en arquitectura escalable, APIs robustas y experiencias de usuario inmersivas.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 w-full sm:w-auto">
              <button 
                onClick={() => setActiveTab('projects')}
                className="w-full sm:w-auto bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-display font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all active:scale-95 cursor-pointer"
              >
                <span>Ver mis proyectos</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button 
                onClick={() => setActiveTab('about')}
                className="w-full sm:w-auto border border-primary-container/60 text-primary-container hover:bg-primary-container/10 px-8 py-4 rounded-xl font-display font-bold transition-all active:scale-95 cursor-pointer flex items-center justify-center"
              >
                <span>Contactar</span>
              </button>
            </div>

            {/* Tech Stack Strip */}
            <div className="mt-16 flex items-center gap-6 opacity-80 border-t border-outline-variant/20 pt-6 w-full">
              <span className="font-label-md text-xs uppercase tracking-widest text-on-surface-variant font-bold shrink-0">
                Tech Stack
              </span>
              <div className="flex gap-4 text-primary-fixed-dim/70">
                <div className="flex items-center gap-1 bg-surface-container/60 border border-outline-variant/30 px-2.5 py-1 rounded-lg text-xs" title="React">
                  <Terminal className="w-4 h-4 text-primary-container" />
                  <span className="font-mono hidden sm:inline text-[11px]">React</span>
                </div>
                <div className="flex items-center gap-1 bg-surface-container/60 border border-outline-variant/30 px-2.5 py-1 rounded-lg text-xs" title="TypeScript">
                  <Code className="w-4 h-4 text-primary-container" />
                  <span className="font-mono hidden sm:inline text-[11px]">TS</span>
                </div>
                <div className="flex items-center gap-1 bg-surface-container/60 border border-outline-variant/30 px-2.5 py-1 rounded-lg text-xs" title="Node.js">
                  <Database className="w-4 h-4 text-primary-container" />
                  <span className="font-mono hidden sm:inline text-[11px]">Node</span>
                </div>
                <div className="flex items-center gap-1 bg-surface-container/60 border border-outline-variant/30 px-2.5 py-1 rounded-lg text-xs" title="Next.js">
                  <Layers className="w-4 h-4 text-primary-container" />
                  <span className="font-mono hidden sm:inline text-[11px]">Next</span>
                </div>
              </div>
            </div>
          </div>

          {/* Avatar Graphic Column */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-8 lg:mt-0 select-none">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
              
              {/* Rotating decorative background rings */}
              <div className="absolute inset-0 border border-primary-container/20 rounded-full animate-[spin_30s_linear_infinite]"></div>
              <div className="absolute inset-4 border border-outline-variant/30 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
              
              {/* Profile Image Container */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-primary-fixed-dim/40 p-2 glass-card shadow-2xl bg-surface-container/50">
                <img 
                  className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" 
                  alt="Catalina Guerrero Prompto" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlN2Hle9hSIBnqCTNF_wQ4VybCaxvSAc6rQHiJmdSbYwzRzr4jL0Zu1KheV1Znm5XNrxRE3W0s_T6H31pq4KBgl_CxtGLbHC5cGYmQWZoI5NGVF5c6TgnZm72XAV0GsQbA90zyrz-lPaa1VozgSdiMw6Ryenepa1WqvMa9U6fgc3QR3xvgTeb1wmqJykkGJia74ftvT9kExE_J22Ab069YUm7x2CEF2pdtwIQMKIozkggaad_c7XF5HkR81GdqfgAqP72SmTiAVOs"
                />
              </div>

              {/* Floating Badge (12+ Años EXP) */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-2 -right-2 bg-surface-container border border-primary-container/30 rounded-xl p-4 shadow-xl select-none"
              >
                <span className="font-display font-extrabold text-primary-fixed-dim text-2xl tracking-tighter block text-glow leading-none mb-1">
                  12+
                </span>
                <span className="font-label-md text-[10px] uppercase text-on-surface-variant tracking-wider font-semibold">
                  Años EXP
                </span>
              </motion.div>
            </div>
          </div>

        </div>
      </section>

      {/* Bento Grid Highlights Section */}
      <section className="py-16 border-t border-outline-variant/20 mt-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-on-background uppercase">
              Proyectos Destacados
            </h2>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-lg mt-2">
              Una selección de trabajos de alta escala donde el diseño sofisticado y la robustez técnica convergen.
            </p>
          </div>
          
          <button 
            onClick={() => setActiveTab('projects')}
            className="text-primary-fixed-dim hover:text-primary-container font-display text-sm font-bold flex items-center gap-1.5 hover:translate-x-1.5 transition-transform cursor-pointer"
          >
            <span>Ver todos los proyectos</span>
            <span className="text-lg">↗</span>
          </button>
        </div>

        {/* The 2-Grid Bento Display */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Omni-Vault Protocol (8 cols) */}
          <motion.div 
            onClick={() => setActiveTab('projects')}
            whileHover={{ y: -6 }}
            className="md:col-span-8 group relative rounded-xl overflow-hidden glass-card cursor-pointer h-[400px]"
          >
            {/* Background project image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ 
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAIq98riChbyXpw7Yq_urAOqUB8AZArFQtsqnImPSVHqGJCxoO4WMRukIzlYBlVNH5LTI2EJ5OEChpakPKFCjHmfZ79YR0NERM3CXJK0RgzrSnV573hxcrZKEE_jCDjpLMsO081VpxBasjRUi6owTtgQu4Ddcv6rGH2ilXy1RliS8FrcJc4zSn5pJYx2xSRllgFIV2JlJ7ZS_me7f0ijrnXL5uL7Q3SzCoQfe3dIFoKB3hQxJKCJhNT-huGXThBx3tOFHrv6fUW7kw')` 
              }}
            ></div>
            
            {/* Ambient vignette gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/40 to-transparent"></div>
            
            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <span className="font-label-md text-xs text-primary-container font-bold uppercase tracking-widest mb-2 block">
                FinTech • 2023
              </span>
              <h3 className="font-display text-2xl font-extrabold mb-2 text-on-surface group-hover:text-primary-container transition-colors">
                Omni-Vault Protocol
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant max-w-md">
                Sistema de custodia y gestión de activos criptográficos de alta seguridad con procesamiento en tiempo real y micro-servicios distribuidos.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Nexus Core (4 cols) */}
          <motion.div 
            onClick={() => setActiveTab('projects')}
            whileHover={{ y: -6 }}
            className="md:col-span-4 group relative rounded-xl overflow-hidden glass-card cursor-pointer h-[400px]"
          >
            {/* Background project image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ 
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDpEcSy_fDwwlNye0aDlncyBOc-ndFlVROL4NP1YRzZkMf-QEVUXKVNRZCT9CLOLVyYE3QQuLl8Jas-wU2TA3zu2LEeGEBa3oYuYKpiFcnJe6n7UCr5dET9sNLst__o2j8DDqVwIy5BzEv8lofL8buB9raad5GwpwFMnptBXCUfrYKAetCH2apXAmt7_QBZXxLNG5ihZZw_StaaBt-abV3T6rcoEjNW-rT73b3SyE33z8hdg7lR28_vJWAeOulBvOepDh6FP4rcNY4')` 
              }}
            ></div>
            
            {/* Ambient vignette gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/40 to-transparent"></div>
            
            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <span className="font-label-md text-xs text-secondary font-bold uppercase tracking-widest mb-2 block">
                E-commerce • 2024
              </span>
              <h3 className="font-display text-2xl font-extrabold mb-2 text-on-surface group-hover:text-secondary transition-colors">
                Nexus Core
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant">
                Plataforma de comercio global ultra-rápida basada en arquitecturas de Micro-Frontends, balanceo inteligente y bases de datos federadas.
              </p>
            </div>
          </motion.div>

        </div>
      </section>
    </motion.div>
  );
}
