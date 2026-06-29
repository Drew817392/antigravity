import React from 'react';
import { ActiveTab } from '../types';
import { MessageSquareCode, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onLogout: () => void;
}

export default function Header({ activeTab, setActiveTab, onLogout }: HeaderProps) {
  const navItems: { label: string; value: ActiveTab }[] = [
    { label: 'Inicio', value: 'inicio' },
    { label: 'Work', value: 'work' },
    { label: 'Skills', value: 'skills' },
    { label: 'Projects', value: 'projects' },
    { label: 'About', value: 'about' },
  ];

  return (
    <header className="bg-surface/80 backdrop-blur-xl flex justify-between items-center w-full px-5 md:px-16 h-16 z-50 sticky top-0 border-b border-outline-variant/30 select-none">
      {/* Left side profile branding */}
      <div 
        onClick={() => setActiveTab('inicio')}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-9 h-9 rounded-full overflow-hidden border border-outline-variant/50 group-hover:border-primary-container transition-all duration-300">
          <img 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
            alt="Catalina Guerrero Prompto" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6NuQxob6QcvDCmb3dXB7nZmKshJRGNnKzaM_URlbC2dNctNH_lPfnRwyhYuC0e1tJlz7AkHlYqNVNoI-tPktC6iJul8MTqi056svOYibVV1q9kVUbx9mvol-uiC08_PxlhSJFBkaSYCCB8--xvCy8LmMtxPvyV06vifknBe0jcgBU4ILWuFD8J_R9S0i3a5w8JrFXD5iWAH5fUIVzV5BQAkj6kOJwmhBiZpQ3ogBBidZeoBVxGopxX6OtS9Uw0bMNp_CpwnIi7J8"
          />
        </div>
        <span className="font-display text-xs md:text-sm font-bold tracking-widest text-primary-fixed-dim transition-colors duration-300 group-hover:text-primary-container uppercase">
          CATALINA GUERRERO PROMPTO
        </span>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => {
          const isActive = activeTab === item.value;
          return (
            <button
              key={item.value}
              onClick={() => setActiveTab(item.value)}
              className={`font-label-md text-xs tracking-wider uppercase font-medium cursor-pointer transition-all duration-300 relative py-1 ${
                isActive 
                  ? 'text-primary-fixed-dim font-bold font-glow' 
                  : 'text-on-surface-variant hover:text-primary-container'
              }`}
            >
              {item.label}
              {isActive && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary-container shadow-[0_0_8px_#00f0ff] rounded-full"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        {/* Let's Talk Trigger (Switches tab to Contact - 'about') */}
        <button 
          onClick={() => setActiveTab('about')}
          className="bg-primary-container text-on-primary hover:text-on-primary-container px-4 md:px-5 py-2 rounded-lg font-label-md text-xs font-bold active:scale-95 transition-transform cursor-pointer hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] flex items-center gap-1.5"
        >
          <MessageSquareCode className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">LET'S TALK</span>
          <span className="sm:hidden">CONTACT</span>
        </button>

        {/* Lock / Exit button to re-secure the portfolio */}
        <button
          onClick={onLogout}
          title="Bloquear acceso"
          className="p-2 text-on-surface-variant/70 hover:text-error hover:bg-error/10 border border-transparent hover:border-error/20 rounded-lg transition-all duration-300 cursor-pointer text-xs flex items-center gap-1"
        >
          <span>LOCK</span>
        </button>
      </div>
    </header>
  );
}
