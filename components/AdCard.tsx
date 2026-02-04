
import React from 'react';
import { AdItem } from '../types';

interface AdCardProps {
  ad: AdItem;
}

const AdCard: React.FC<AdCardProps> = ({ ad }) => {
  return (
    <div className="p-4 border-b border-blue-500/10 bg-blue-50 dark:bg-blue-500/[0.02] hover:bg-blue-100 dark:hover:bg-blue-500/[0.04] transition-all cursor-pointer group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[13px] text-blue-700 dark:text-blue-400">
            {ad.brand}
          </span>
          <span className="bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-500 text-[10px] px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 font-bold uppercase tracking-wider">
            Patrocinado
          </span>
        </div>
      </div>
      
      <div className="flex gap-4 items-start">
        <div className="flex-1 flex flex-col gap-1.5">
          <h3 className="text-[16px] font-bold leading-tight text-slate-900 dark:text-slate-100">
            {ad.title}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-[13.5px] leading-snug">
            {ad.description}
          </p>
          <button className="mt-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-4 rounded-lg transition-all w-fit shadow-lg shadow-blue-600/20 active:scale-95">
            {ad.ctaText}
          </button>
        </div>

        <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-lg overflow-hidden border border-blue-200 dark:border-blue-500/20 bg-slate-100 dark:bg-slate-900">
          <img 
            src={ad.imageUrl} 
            alt={ad.brand}
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </div>
    </div>
  );
};

export default AdCard;
