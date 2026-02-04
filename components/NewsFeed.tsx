
import React, { useState, useEffect, useCallback, useRef } from 'react';
import NewsCard from './NewsCard';
import AdCard from './AdCard';
import { NewsItem, AdItem, FeedElement, VerticalType } from '../types';
import { fetchNewsByCategory } from '../services/geminiService';
import { FOOTBALL_TEAMS, VERTICALS } from '../constants';

interface NewsFeedProps {
  vertical: VerticalType | string;
  region: string | null;
  isPro?: boolean;
}

// Cache de memória para evitar requisições ao trocar de abas rapidamente
const memoryCache: Record<string, { data: FeedElement[], timestamp: number }> = {};
const MEMORY_CACHE_DURATION = 5 * 60 * 1000;

const FICTIONAL_ADS: AdItem[] = [
  {
    id: 'ad-1',
    brand: 'Nexa Bank',
    title: 'A conta digital que rende 110% do CDI',
    description: 'Abra sua conta em 3 minutos e comece a investir no mercado brasileiro com taxa zero.',
    ctaText: 'Abrir Conta',
    imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=200&h=200',
    isAd: true
  }
];

const SkeletonCard = () => (
  <div className="p-4 border-b border-slate-200 dark:border-slate-800 animate-pulse">
    <div className="flex items-center gap-2 mb-3">
      <div className="w-20 h-3 bg-slate-200 dark:bg-slate-800 rounded"></div>
      <div className="w-12 h-3 bg-slate-200 dark:bg-slate-800 rounded"></div>
    </div>
    <div className="flex gap-4 items-start">
      <div className="flex-1 space-y-3">
        <div className="w-full h-5 bg-slate-200 dark:bg-slate-800 rounded"></div>
        <div className="w-3/4 h-5 bg-slate-200 dark:bg-slate-800 rounded"></div>
      </div>
      <div className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-lg flex-shrink-0"></div>
    </div>
  </div>
);

const NewsFeed: React.FC<NewsFeedProps> = ({ vertical, region, isPro }) => {
  const [items, setItems] = useState<FeedElement[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeSubFilter, setActiveSubFilter] = useState('Todos');
  const [isFromCache, setIsFromCache] = useState(false);
  
  const verticalLabel = VERTICALS.find(v => v.id === vertical)?.label || vertical;

  const injectAds = (newsItems: NewsItem[]): FeedElement[] => {
    if (isPro) return newsItems;
    const result: FeedElement[] = [];
    newsItems.forEach((item, index) => {
      result.push(item);
      if (index === 3) result.push(FICTIONAL_ADS[0]);
    });
    return result;
  };

  const loadNews = useCallback(async (isInitial = true, subFilter?: string) => {
    const filter = subFilter || activeSubFilter;
    let query = verticalLabel;
    if (region) query += ` em ${region}`;
    if (filter && filter !== 'Todos') query += ` (${filter})`;
    
    const cacheKey = `${vertical}-${region}-${filter}`;

    // 1. Verificação do Cache de Memória
    const cached = memoryCache[cacheKey];
    if (cached && (Date.now() - cached.timestamp < MEMORY_CACHE_DURATION)) {
      setItems(cached.data);
      setIsFromCache(true);
      setLoading(false);
      return;
    }

    if (isInitial) {
      setLoading(true);
      setItems([]);
    } else {
      setRefreshing(true);
    }
    setError(null);
    setIsFromCache(false);

    try {
      const data = await fetchNewsByCategory(query);
      const elements = injectAds(data);
      
      // Salva no cache de memória
      memoryCache[cacheKey] = {
        data: elements,
        timestamp: Date.now()
      };
      
      setItems(elements);
    } catch (err: any) {
      setError("Não foi possível carregar as notícias. Tente novamente em instantes.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [verticalLabel, region, activeSubFilter, isPro, vertical]);

  useEffect(() => {
    setActiveSubFilter('Todos');
    loadNews(true);
  }, [vertical, region]);

  const handleSubFilter = (team: string) => {
    setActiveSubFilter(team);
    loadNews(true, team);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-950 min-h-screen border-x border-slate-200 dark:border-slate-800/60 shadow-2xl relative transition-colors duration-300">
      <div className="sticky top-16 z-30 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md px-4 py-3 border-b border-slate-200 dark:border-slate-800/60 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              {verticalLabel}
              {(loading || refreshing) && <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>}
            </h2>
            <div className="flex items-center gap-2">
              <p className="text-xs text-slate-500 font-medium">
                {region ? `📍 ${region}` : '🌎 Nacional'}
              </p>
              <div className="flex gap-1">
                <span className="text-[9px] bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full font-black border border-green-200 dark:border-green-800/50 shadow-sm flex items-center gap-1">
                  LIVE SEARCH
                </span>
                {isFromCache && (
                  <span className="text-[9px] bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full font-bold border border-blue-100 dark:border-blue-800/40">
                    CACHED
                  </span>
                )}
              </div>
            </div>
          </div>
          <button 
            onClick={() => loadNews(false)}
            disabled={refreshing || loading}
            className="text-slate-400 hover:text-blue-600 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all disabled:opacity-30"
          >
            <svg className={refreshing ? 'animate-spin' : ''} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
          </button>
        </div>

        {vertical === 'futebol' && (
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar -mx-2 px-2">
            {FOOTBALL_TEAMS.map((team) => (
              <button
                key={team}
                onClick={() => handleSubFilter(team)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  activeSubFilter === team
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
                }`}
              >
                {team}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-800/60">
        {loading ? (
          Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
        ) : error ? (
          <div className="p-12 text-center flex flex-col items-center gap-4">
             <div className="text-slate-500 text-sm">{error}</div>
             <button onClick={() => loadNews(true)} className="text-blue-600 font-bold">Tentar novamente</button>
          </div>
        ) : items.length > 0 ? (
          items.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              {'isAd' in item ? (
                <AdCard ad={item as AdItem} />
              ) : (
                <NewsCard news={item as NewsItem} />
              )}
            </div>
          ))
        ) : (
          <div className="p-20 text-center text-slate-400">Nenhuma notícia encontrada no momento.</div>
        )}
      </div>
    </div>
  );
};

export default NewsFeed;
