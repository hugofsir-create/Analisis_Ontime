import React from 'react';
import { Bell } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 w-full z-50 glass-header border-b border-white/5 flex items-center justify-between px-6 h-16">
      <div className="flex items-center gap-3">
        <div className="h-10 px-2 flex items-center justify-center">
          <img 
            src="https://www.calicoweb.com.ar/wp-content/uploads/2021/05/logo-calico.png" 
            alt="CALICO Logistica" 
            className="h-8 object-contain brightness-0 invert"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="w-px h-6 bg-white/10 mx-2" />
        <span className="text-xl font-black tracking-tighter text-primary font-headline">Analisis on-Time</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-white/5 transition-colors active:scale-95">
          <Bell className="w-6 h-6 text-on-surface-variant" />
        </button>
      </div>
    </header>
  );
};
