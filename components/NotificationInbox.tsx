
import React from 'react';
import { AppNotification, Language } from '../types';
import { Mail, MessageSquare, Bell, Info, CheckCircle } from 'lucide-react';

interface NotificationInboxProps {
  notifications: AppNotification[];
  language: Language;
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
}

const NotificationInbox: React.FC<NotificationInboxProps> = ({ notifications, onMarkAsRead, onClearAll }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'sms': return <MessageSquare className="w-5 h-5 text-emerald-500" />;
      case 'email': return <Mail className="w-5 h-5 text-blue-500" />;
      case 'system': return <Bell className="w-5 h-5 text-orange-500" />;
      default: return <Info className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-right duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Inbox</h2>
        {notifications.length > 0 && (
          <button 
            onClick={onClearAll}
            className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center opacity-20 text-center">
          <CheckCircle size={64} className="mb-4" />
          <p className="font-black uppercase tracking-[0.2em] text-[10px]">All caught up</p>
          <p className="text-xs font-bold mt-2">No new alerts from the node.</p>
        </div>
      ) : (
        <div className="space-y-3 overflow-y-auto pr-1 pb-10">
          {notifications.map((notif) => (
            <div 
              key={notif.id}
              onClick={() => onMarkAsRead(notif.id)}
              className={`p-5 rounded-[28px] border transition-all cursor-pointer relative overflow-hidden ${
                notif.isRead 
                  ? 'bg-white border-gray-100 opacity-60' 
                  : 'bg-white border-blue-100 shadow-md ring-1 ring-blue-50'
              }`}
            >
              {!notif.isRead && (
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-600"></div>
              )}
              <div className="flex gap-4">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                  notif.type === 'sms' ? 'bg-emerald-50' : 
                  notif.type === 'email' ? 'bg-blue-50' : 'bg-orange-50'
                }`}>
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-sm font-black text-gray-900 leading-tight">{notif.title}</h4>
                    <span className="text-[8px] font-bold text-gray-400 whitespace-nowrap">{notif.timestamp}</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">{notif.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationInbox;
