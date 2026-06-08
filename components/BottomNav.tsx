
import React from 'react';
import { ViewState, Language } from '../types';
import { t } from '../i18n';

interface BottomNavProps {
  language: Language;
  activeView: ViewState;
  onChange: (view: ViewState) => void;
  hasActiveToken: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ language, activeView, onChange, hasActiveToken }) => {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 flex justify-around items-center py-4 px-4 z-50 rounded-t-[40px] shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
      <button 
        onClick={() => onChange('home')}
        className={`flex flex-col items-center gap-1 transition-all flex-1 ${activeView === 'home' ? 'text-[#000080] scale-110' : 'text-gray-300 hover:text-gray-400'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeView === 'home' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span className="text-[8px] font-black uppercase tracking-tighter">{t('home', language)}</span>
      </button>

      <button 
        onClick={() => onChange('token')}
        disabled={!hasActiveToken}
        className={`flex flex-col items-center gap-1 transition-all flex-1 relative ${activeView === 'token' ? 'text-[#FF9933] scale-110' : !hasActiveToken ? 'opacity-10 grayscale' : 'text-gray-300'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeView === 'token' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
        <span className="text-[8px] font-black uppercase tracking-tighter">{t('token', language)}</span>
        {hasActiveToken && activeView !== 'token' && (
            <span className="absolute top-0 right-1/4 w-2 h-2 bg-[#138808] rounded-full border-2 border-white animate-pulse"></span>
        )}
      </button>

      <button 
        onClick={() => onChange('history')}
        className={`flex flex-col items-center gap-1 transition-all flex-1 ${activeView === 'history' ? 'text-[#138808] scale-110' : 'text-gray-300 hover:text-gray-400'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeView === 'history' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
        <span className="text-[8px] font-black uppercase tracking-tighter">{t('log', language)}</span>
      </button>

      <button 
        onClick={() => onChange('profile')}
        className={`flex flex-col items-center gap-1 transition-all flex-1 ${activeView === 'profile' ? 'text-[#000080] scale-110' : 'text-gray-300 hover:text-gray-400'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeView === 'profile' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span className="text-[8px] font-black uppercase tracking-tighter">{t('user', language)}</span>
      </button>
    </nav>
  );
};

export default BottomNav;
