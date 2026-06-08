
import React from 'react';
import { Service, Token } from '../types';

interface BookingModalProps {
  service: Service;
  userRole: 'citizen' | 'official';
  userName: string;
  existingAppointments: Token[];
  onClose: () => void;
  onConfirm: (data: { isScheduled: boolean, date?: string, time?: string }) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ service, userName, onClose, onConfirm }) => {
  const totalWaitMinutes = Math.round(((service.currentQueue * service.processingTimeMinutes) / service.activeCounters) * 1.1);
  
  const arrivalTime = new Date(Date.now() + totalWaitMinutes * 60000).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  return (
    <div className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-md flex items-end justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-[#F8F9FA] w-full max-w-md rounded-t-[48px] rounded-b-3xl p-8 shadow-2xl animate-in slide-in-from-bottom-10 duration-500 border-t border-white/50">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">{service.title} Queue</h3>
            <p className="text-[10px] font-black text-[#138808] uppercase tracking-[0.2em]">Confirming token for {userName}</p>
          </div>
          <button onClick={onClose} className="p-2.5 bg-white rounded-full shadow-sm border border-gray-100 active:scale-95 transition-all">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="bg-white rounded-[40px] p-8 mb-8 border border-gray-100 shadow-xl shadow-blue-900/5 overflow-hidden relative group">
           <div className="absolute top-0 right-0 w-40 h-40 bg-orange-50/50 rounded-full -mr-20 -mt-20"></div>
           
           <div className="relative z-10 space-y-8">
              <div className="flex items-start justify-between">
                 <div className="flex flex-col">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Estimated Slot</span>
                    <span className="text-4xl font-black text-[#000080] tracking-tighter">
                      {arrivalTime} 
                    </span>
                 </div>
              </div>

              <div className="bg-[#138808] p-5 rounded-3xl text-white shadow-lg shadow-green-100">
                  <p className="text-[9px] font-black uppercase tracking-widest opacity-80 mb-1 text-white">Identity Link</p>
                  <p className="text-sm font-bold leading-tight">This token is uniquely linked to your Aadhaar-verified identity.</p>
              </div>
           </div>
        </div>

        <div className="space-y-4">
           <button 
             onClick={() => onConfirm({ isScheduled: false })}
             className="w-full bg-[#FF9933] text-white p-6 rounded-[32px] font-black text-sm shadow-2xl shadow-orange-200 flex items-center justify-between group active:scale-95 transition-all border-b-4 border-orange-800"
           >
              <div className="flex flex-col items-start text-left">
                 <span className="tracking-tight text-lg">Generate Token</span>
                 <span className="text-[10px] opacity-70 font-bold uppercase tracking-widest">Digital India Sync</span>
              </div>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>
           </button>
           <button onClick={onClose} className="w-full text-gray-400 font-black text-[10px] uppercase tracking-widest">Go Back</button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
