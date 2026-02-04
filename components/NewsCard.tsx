
import React, { useState } from 'react';
import { NewsItem } from '../types';

interface NewsCardProps {
  news: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [showSources, setShowSources] = useState(false);

  const openLink = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (news.url && news.url.startsWith('http')) {
      window.open(news.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(news.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="p-4 border-b border-slate-200 dark:border-slate-800/60 bg-white dark:bg-transparent hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-all cursor-pointer group"
      onClick={openLink}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="flex items-center gap-1">
          <span className="font-bold text-[13px] text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {news.source}
          </span>
          <svg className="text-blue-500 w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.5 12.5c0-1.58-.88-2.95-2.18-3.65.25-.53.38-1.1.38-1.72 0-2.26-1.83-4.1-4.1-4.1-.62 0-1.19.13-1.72.38C14.18 2.13 12.81 1.25 11.23 1.25c-1.58 0-2.95.88-3.65 2.18-.53-.25-1.1-.38-1.72-.38-2.26 0-4.1 1.83-4.1 4.1 0 .62.13 1.19.38 1.72C1.13 9.3 0.25 10.67 0.25 12.25c0 1.58.88 2.95 2.18 3.65-.25.53-.38 1.1-.38 1.72 0 2.26 1.83 4.1 4.1 4.1.62 0 1.19-.13 1.72-.38 1.05 1.95 3.1 3.23 5.48 3.23 2.38 0 4.43-1.28 5.48-3.23.53.25 1.1.38 1.72.38 2.26 0 4.1-1.83 4.1-4.1 0-.62-.13-1.19-.38-1.72 1.3-1.05 2.18-2.42 2.18-4.01zm-14.32 4.02l-3.38-3.38 1.41-1.41 1.97 1.97 4.97-4.97 1.41 1.41-6.38 6.38z" />
          </svg>
        </div>
        <span className="text-slate-300 dark:text-slate-600 text-[11px]">•</span>
        <span className="text-slate-500 text-[11px] font-medium">{news.timestamp}</span>
      </div>
      
      <div className="flex gap-4 items-start">
        <div className="flex-1 flex flex-col gap-1.5">
          <h3 className="text-[16px] font-bold leading-tight text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-slate-50 transition-colors line-clamp-2">
            {news.title}
          </h3>
          
          {news.summary && (
            <p className="text-slate-600 dark:text-slate-400 text-[13.5px] leading-snug line-clamp-2">
              {news.summary}
            </p>
          )}
        </div>

        {news.imageUrl && !imgError && (
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            <img 
              src={news.imageUrl} 
              alt={news.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          </div>
        )}
      </div>

      {news.citations && news.citations.length > 0 && (
        <div className="mt-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg p-2 border border-slate-100 dark:border-slate-800/40">
          <button 
            onClick={(e) => { e.stopPropagation(); setShowSources(!showSources); }}
            className="text-[10px] font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            {showSources ? 'Ocultar Fontes de Busca Real' : 'Confirmar com Fontes Oficiais de Hoje'}
          </button>
          
          {showSources && (
            <div className="mt-2 space-y-1 animate-in fade-in slide-in-from-top-1 duration-200">
              {news.citations.map((cit, idx) => (
                <a 
                  key={idx}
                  href={cit.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="block text-[10px] text-slate-500 hover:text-blue-500 truncate py-0.5"
                >
                  🔗 {cit.title || cit.uri}
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-5 text-slate-400 dark:text-slate-500 mt-3">
        <button 
          onClick={handleShare}
          className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group/btn"
        >
          <div className="p-1.5 rounded-full group-hover/btn:bg-blue-500/10">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
          </div>
          <span className="text-[11px] font-bold">{copied ? 'Copiado!' : ''}</span>
        </button>
        
        <button 
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1 hover:text-pink-600 dark:hover:text-pink-500 transition-colors group/btn" 
        >
          <div className="p-1.5 rounded-full group-hover/btn:bg-pink-500/10">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
          </div>
        </button>

        <div className="flex-1"></div>

        <span className="text-[10px] font-bold text-blue-500 dark:text-blue-400 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
          Acessar Portal Original
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </span>
      </div>
    </div>
  );
};

export default NewsCard;
