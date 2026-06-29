import React from 'react';
import { ActiveTab } from '../types';
import { Home, Terminal, Layers, Grid, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const items: { label: string; value: ActiveTab; icon: React.ComponentType<any> }[] = [
    { label: 'Inicio', value: 'inicio', icon: Home },
    { label: 'Work', value: 'work', icon: Terminal },
    { label: 'Skills', value: 'skills', icon: Layers },
    { label: 'Projects', value: 'projects', icon: Grid },
    { label: 'About', value: 'about', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-2 md:hidden bg-surface-container/90 backdrop-blur-md border-t border-outline-variant/20 shadow-[0_-4px_20px_rgba(0,240,255,0.1)] rounded-t-xl select-none">
      {items.map((item) => {
        const isActive = activeTab === item.value;
        const Icon = item.icon;
        
        return (
          <button
            key={item.value}
            onClick={() => setActiveTab(item.value)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-300 active:scale-90 cursor-pointer ${
              isActive 
                ? 'text-primary-container bg-primary-container/10' 
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/30'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'}`} />
            <span className="font-label-md text-[10px] uppercase tracking-wider mt-1 font-semibold">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
