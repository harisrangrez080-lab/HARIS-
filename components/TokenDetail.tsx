
import React, { useState } from 'react';
import { Token, Language } from '../types';
import { t, translateService } from '../i18n';
import { speakText } from '../services/audioService';
import { Volume2, VolumeX, CheckCircle, ExternalLink } from 'lucide-react';

interface TokenDetailProps {
  token: Token;
  language: Language;
  groundedInfo: any;
  isLoadingGrounded: boolean;
  onCancel: () => void;
  onFinish: () => void;
}

const TokenDetail: React.FC<TokenDetailProps> = ({ token, language, groundedInfo, isLoadingGrounded, onFinish }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isCalled = token.position === 0;

  const handleSpeak = async () => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    const serviceName = translateService(token.serviceName, language);
    const text = isCalled 
      ? `Token ${token.number} is ready at counter ${token.counter}`
      : `Token ${token.number} for ${serviceName}. There are ${token.position} people ahead of you.`;
    
    await speakText(text);
    setIsSpeaking(false);
  };

  return (
    <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className={`absolute top-0 left-0 right-0 h-48 -z-10 transition-colors duration-700 ${isCalled ? 'bg-[#138808]' : 'bg-[#FF9933]'}`} />

      <div className="bg-white rounded-[40px] shadow-2xl p-8 mb-6 mt-4 relative overflow-hidden border border-gray-100">
        <button 
          onClick={handleSpeak}
          className={`absolute top-6 right-6 p-3 rounded-2xl transition-all active:scale-90 ${isSpeaking ? 'bg-orange-500 text-white animate-pulse' : 'bg-gray-100 text-gray-400'}`}
        >
          {isSpeaking ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>

        <div className="text-center mb-6 pt-4">
          <div className="inline-block px-4 py-1.5 bg-orange-50 text-[#FF9933] rounded-full text-[10px] font-black uppercase tracking-[0.1em] mb-6">
            {translateService(token.serviceName, language)} • {isCalled ? 'ACTIVE' : 'IN QUEUE'}
          </div>
          
          <div className="mb-4">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] block mb-1">Queue Holder</span>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">{token.residentName || 'Resident'}</h2>
          </div>

          <div className="relative bg-gray-50 border border-gray-200 rounded-3xl p-8 mb-6">
             <span className="text-[9px] font-black text-[#000080]/40 uppercase tracking-[0.4em] mb-2 block">Token Number</span>
             <h2 className={`font-black text-7xl tracking-tighter ${isCalled ? 'text-[#138808]' : 'text-gray-900'}`}>
                {token.number}
             </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 p-5 rounded-3xl flex flex-col items-center">
            <span className="text-[9px] font-black text-gray-400 uppercase mb-1">{t('yourTurn', language)}</span>
            <span className={`text-xl font-black ${isCalled ? 'text-[#138808]' : 'text-gray-800'}`}>
              {isCalled ? t('now', language) : `#${token.position}`}
            </span>
          </div>
          <div className="bg-gray-50 p-5 rounded-3xl flex flex-col items-center">
            <span className="text-[9px] font-black text-gray-400 uppercase mb-1">{t('estArrival', language)}</span>
            <span className="text-xl font-black text-[#000080]">{token.estTime}</span>
          </div>
        </div>

        <div className="bg-orange-50/50 rounded-[32px] p-6 border border-orange-100">
           <h4 className="text-[10px] font-black text-[#FF9933] uppercase tracking-[0.2em] mb-3">Office Guidance</h4>
           {isLoadingGrounded ? (
             <div className="space-y-2">
               <div className="h-4 bg-orange-100 animate-pulse rounded w-full"></div>
               <div className="h-4 bg-orange-100 animate-pulse rounded w-3/4"></div>
             </div>
           ) : (
             <div className="space-y-3">
               <p className="text-xs text-gray-700 font-medium italic">"{groundedInfo?.text || 'Proceed to the main hall upon arrival.'}"</p>
               {/* Fixed: Extract URLs from groundingChunks and list them as links per Gemini API guidelines */}
               {groundedInfo?.sources && groundedInfo.sources.length > 0 && (
                 <div className="flex flex-wrap gap-2 mt-4">
                   {groundedInfo.sources.map((source: any, idx: number) => (
                     <a 
                       key={idx} 
                       href={source.uri} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-orange-200 text-[9px] font-black text-[#FF9933] uppercase hover:bg-orange-100 transition-colors"
                     >
                       <ExternalLink size={10} />
                       {source.title}
                     </a>
                   ))}
                 </div>
               )}
             </div>
           )}
        </div>
      </div>

      <button 
        onClick={onFinish}
        className="w-full py-6 bg-[#138808] text-white rounded-[32px] font-black text-sm shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3"
      >
        <CheckCircle size={20} />
        {isCalled ? 'Complete Transaction' : 'Back to Home'}
      </button>
    </div>
  );
};

export default TokenDetail;
