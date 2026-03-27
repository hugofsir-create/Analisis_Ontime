import React from 'react';
import { NAV_ITEMS, Screen } from '../../constants';
import { motion } from 'motion/react';

interface NavbarProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeScreen, onNavigate }) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 glass-header z-50 rounded-t-xl shadow-[0_-4px_24px_rgba(0,0,0,0.4)] border-t border-white/5">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeScreen === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-200 ${
              isActive 
                ? 'text-primary scale-110 font-bold' 
                : 'text-on-surface-variant opacity-70 hover:text-primary'
            }`}
          >
            <Icon className={`w-6 h-6 ${isActive ? 'fill-primary/10' : ''}`} />
            <span className="text-[11px] font-medium uppercase tracking-wider mt-1">
              {item.label}
            </span>
            {isActive && (
              <motion.div 
                layoutId="activeTab"
                className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
};
