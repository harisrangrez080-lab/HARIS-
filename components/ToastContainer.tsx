
import React from 'react';
import { NotificationToast } from '../types';

interface ToastContainerProps {
  toasts: NotificationToast[];
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts }) => {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[200] w-full max-w-[340px] flex flex-col gap-3 pointer-events-none">
      {toasts.map(toast => (
        <div 
          key={toast.id}
          className={`px-5 py-4 rounded-[24px] shadow-2xl flex items-center gap-4 animate-in slide-in-from-top-4 fade-in duration-300 pointer-events-auto border transition-all ${
            toast.type === 'email' ? 'bg-blue-600 text-white border-blue-400' : 
            toast.type === 'sms' ? 'bg-emerald-600 text-white border-emerald-400' : 
            toast.type === 'success' ? 'bg-green-600 text-white border-green-400' :
            toast.type === 'warning' ? 'bg-orange-500 text-white border-orange-300 ring-4 ring-orange-500/10' :
            'bg-gray-900 text-white border-gray-700'
          }`}
        >
          <div className="shrink-0">
            {toast.type === 'email' ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            ) : toast.type === 'sms' ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            ) : toast.type === 'warning' ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            )}
          </div>
          <p className="text-xs font-black leading-tight tracking-tight">{toast.message}</p>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
