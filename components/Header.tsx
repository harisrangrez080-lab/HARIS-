
import React from 'react';
import { User, Language } from '../types';
import { t } from '../i18n';
import { Bell } from 'lucide-react';

interface HeaderProps {
  user: User | null;
  language: Language;
  onLogout: () => void;
  unreadCount: number;
  onOpenNotifications: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, language, onLogout, unreadCount, onOpenNotifications }) => {
  if (!user) return null;

  return (
    <header className="bg-[#FF9933] text-white p-4 pt-8 shadow-md relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl"></div>
      <div className="flex justify-between items-center relative z-10">
        <div className="flex flex-col">
          <h1 className="text-xl font-black leading-tight text-white drop-shadow-sm">{t('welcomeTitle', language)}</h1>
          <div className="flex items-center gap-1.5 mt-1">
            <div className="w-1.5 h-1.5 bg-[#138808] rounded-full animate-pulse"></div>
            <p className="text-[8px] font-black opacity-90 uppercase tracking-[0.2em] text-[#000080]">
              State Sync: Active • IND-BLR
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Notification Trigger */}
          <button 
            onClick={onOpenNotifications}
            className="relative p-2.5 bg-white/20 hover:bg-white/30 rounded-full transition-all active:scale-90 border border-white/20 group"
            aria-label="View notifications"
          >
            <Bell size={20} className="text-white group-hover:rotate-12 transition-transform" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 border-2 border-[#FF9933] rounded-full text-[9px] font-black flex items-center justify-center shadow-lg animate-bounce">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <div className="bg-[#000080] px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter text-white border border-white/20 shadow-sm">
            {language}
          </div>
          
          <button 
            onClick={onLogout}
            className="group flex items-center gap-3 bg-white/20 hover:bg-white/30 p-1 pr-4 rounded-full transition-all active:scale-95 border border-white/20"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow-lg">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </div>
            <div className="text-left hidden xs:block">
              <p className="text-[10px] font-black leading-none uppercase truncate max-w-[80px] tracking-tight text-[#000080]">{user.name}</p>
              <p className="text-[8px] opacity-60 font-black uppercase mt-1 text-white">Secure Exit</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
