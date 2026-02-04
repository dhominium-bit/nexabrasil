
import React from 'react';
import { VERTICALS, STATES } from '../constants';
import { VerticalType } from '../types';

interface SidebarProps {
  activeVertical: VerticalType | string;
  activeRegion: string | null;
  onVerticalChange: (v: VerticalType) => void;
  onRegionChange: (r: string | null) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeVertical, 
  activeRegion, 
  onVerticalChange, 
  onRegionChange, 
  isMobile, 
  onClose 
}) => {
  const handleVertical = (v: VerticalType) => {
    onVerticalChange(v);
    if (isMobile && onClose) onClose();
  };

  const handleRegion = (r: string | null) => {
    onRegionChange(r);
    if (isMobile && onClose) onClose();
  };

  return (
    <div className={`flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-colors duration-300 ${isMobile ? 'w-full' : 'w-64 fixed top-16 bottom-0'}`}>
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        <div>
          <h2 className="px-3 text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-2">
            Verticais
          </h2>
          <nav className="space-y-1">
            {VERTICALS.map((v) => (
              <button
                key={v.id}
                onClick={() => handleVertical(v.id as VerticalType)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                  activeVertical === v.id
                    ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/20'
                    : 'text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <span className="text-xl">{v.icon}</span>
                {v.label}
              </button>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="px-3 text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-2 flex justify-between items-center">
            Regional
            {activeRegion && (
              <button 
                onClick={() => handleRegion(null)}
                className="text-[10px] text-blue-600 dark:text-blue-500 hover:underline capitalize font-normal"
              >
                Limpar
              </button>
            )}
          </h2>
          <nav className="space-y-1">
            <button
              onClick={() => handleRegion(null)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all border ${
                activeRegion === null
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold border-blue-100 dark:border-blue-900/30 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 font-medium border-transparent hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <span className="text-lg">🇧🇷</span>
              Brasil (Nacional)
            </button>
            
            {STATES.map((state) => {
              const isActive = activeRegion === state.name;
              return (
                <button
                  key={state.code}
                  onClick={() => handleRegion(state.name)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all border ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold border-blue-100 dark:border-blue-900/30 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 font-medium border-transparent hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border font-bold transition-all ${
                    isActive 
                      ? 'bg-blue-600 text-white border-blue-600' 
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                  }`}>
                    {state.code}
                  </span>
                  {state.name}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 text-xs">
        <p>© 2024 NexaBR</p>
      </div>
    </div>
  );
};

export default Sidebar;
