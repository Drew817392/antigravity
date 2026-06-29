import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full py-8 px-5 md:px-16 flex flex-col md:flex-row justify-between items-center gap-4 bg-surface-container-lowest border-t border-outline-variant/10 select-none pb-24 md:pb-8">
      <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
        <span className="font-display text-xs font-bold text-primary-fixed-dim uppercase tracking-wider">
          CATALINA GUERRERO PROMPTO
        </span>
        <p className="font-mono text-[10px] text-on-surface-variant/60 uppercase">
          © 2026 CATALINA GUERRERO PROMPTO • BUILT WITH PRECISION
        </p>
      </div>

      <div className="flex gap-6 font-mono text-xs">
        <a 
          href="#" 
          onClick={(e) => e.preventDefault()}
          className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors cursor-pointer"
        >
          GitHub
        </a>
        <a 
          href="#" 
          onClick={(e) => e.preventDefault()}
          className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors cursor-pointer"
        >
          LinkedIn
        </a>
        <a 
          href="#" 
          onClick={(e) => e.preventDefault()}
          className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors cursor-pointer"
        >
          Twitter
        </a>
        <a 
          href="#" 
          onClick={(e) => e.preventDefault()}
          className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors cursor-pointer"
        >
          Email
        </a>
      </div>
    </footer>
  );
}
