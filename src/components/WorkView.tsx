import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Cpu } from 'lucide-react';
import { ExperienceItem } from '../types';

export default function WorkView() {
  const experiences: ExperienceItem[] = [
    {
      id: 'exp1',
      role: 'Senior Technical Architect',
      company: 'FinTech Capital Global',
      period: '2021 - Present',
      description: [
        'Lideré la re-arquitectura de nuestro sistema de custodia de activos, migrando de un monolito a una malla de micro-servicios en Go que procesa más de 80,000 transacciones por segundo.',
        'Diseñé e implementé la orquestación en clústeres dinámicos de Kubernetes (EKS), reduciendo el costo de infraestructura en un 35% mediante escalado horizontal predictivo.',
        'Establecí políticas rigurosas de seguridad criptográfica y autenticación mTLS de confianza cero en todas las comunicaciones internas de la red.'
      ],
      tech: ['Go', 'Kubernetes', 'gRPC', 'Docker', 'AWS', 'Redis']
    },
    {
      id: 'exp2',
      role: 'Senior Full-Stack Engineer',
      company: 'CloudScale Solutions Inc.',
      period: '2018 - 2021',
      description: [
        'Desarrollé un API Gateway centralizado y ultra-rápido utilizando Rust y Redis, disminuyendo la latencia de ruteo de red en un 70% (promedio de 1.2ms).',
        'Lideré un equipo de 4 ingenieros en la adopción de Micro-Frontends basados en React y Next.js para modularizar una plataforma de e-commerce con millones de usuarios activos.',
        'Automaticé pipelines complejos de CI/CD para integraciones de bases de datos PostgreSQL con migraciones de esquema sin tiempo de inactividad.'
      ],
      tech: ['Rust', 'React', 'Next.js', 'PostgreSQL', 'Redis', 'TypeScript']
    },
    {
      id: 'exp3',
      role: 'Software Engineer (Full-Stack)',
      company: 'Apex Digital Solutions',
      period: '2014 - 2018',
      description: [
        'Diseñé pipelines de ingesta masiva de logs y telemetría utilizando Python y Kafka para análisis en tiempo real indexado en Elasticsearch.',
        'Colaboré estrechamente con diseñadores de producto para implementar interfaces web altamente adaptativas (responsive) siguiendo estándares de accesibilidad WCAG.',
        'Migré bases de datos legacy locales hacia infraestructuras en la nube administradas con alta disponibilidad.'
      ],
      tech: ['Python', 'Django', 'Kafka', 'Elasticsearch', 'Angular', 'HTML5/CSS3']
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full py-8"
      id="work-view"
    >
      {/* Background glow lights */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-secondary-container/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      {/* Header Section */}
      <header className="mb-16">
        <h1 className="font-display text-4xl font-extrabold text-on-background mb-4 glow-text tracking-tight uppercase">
          Trayectoria Profesional
        </h1>
        <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          12 años dedicados al diseño de sistemas resilientes, ruteadores de alto tráfico y desarrollo full-stack con precisión matemática y pulcritud de interfaz.
        </p>
      </header>

      {/* Timeline Stream */}
      <div className="relative border-l-2 border-outline-variant/30 ml-4 md:ml-8 pl-6 md:pl-10 space-y-12 select-none">
        {experiences.map((exp, index) => (
          <motion.div 
            key={exp.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative"
          >
            {/* Pulsing point indicator on line */}
            <span className="absolute -left-[35px] md:-left-[51px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-surface-container border border-primary-container/40">
              <span className="h-2 w-2 rounded-full bg-primary-container animate-pulse shadow-[0_0_8px_#00f0ff]"></span>
            </span>

            {/* Exp Card Content */}
            <div className="glass-card p-6 md:p-8 rounded-xl relative overflow-hidden">
              {/* Subtle accent light indicator */}
              <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-primary-container via-primary-fixed to-transparent"></div>

              {/* Title Header Row */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 mb-6">
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-on-surface">
                    {exp.role}
                  </h3>
                  <span className="text-primary-fixed-dim font-semibold text-xs md:text-sm uppercase tracking-wider block mt-1">
                    {exp.company}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant/30 shrink-0">
                  <Calendar className="w-4 h-4 text-primary-container" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Bullet points summary */}
              <ul className="space-y-3.5 mb-8">
                {exp.description.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex gap-3 text-sm text-on-surface-variant leading-relaxed">
                    <ChevronRight className="w-4 h-4 text-primary-container shrink-0 mt-1" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies list */}
              <div className="border-t border-outline-variant/15 pt-6">
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant/70 font-bold block mb-3 font-mono">
                  Stack Principal Utilizado
                </span>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span 
                      key={t}
                      className="tech-badge px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
