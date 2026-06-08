
import React from 'react';
import { Service, Language } from '../types';
import { COLORS } from '../constants';
import { translateService } from '../i18n';
import { Fingerprint, Car, Landmark, Globe, Syringe, Users, FileText } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  language: Language;
  onSelect: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, language, onSelect }) => {
  const getIcon = (type: string) => {
    const props = { size: 28, strokeWidth: 2.2 };
    switch (type) {
      case 'credit_card': return <Fingerprint {...props} />;
      case 'directions_car': return <Car {...props} />;
      case 'home': return <Landmark {...props} />;
      case 'book': return <Globe {...props} />;
      case 'local_hospital': return <Syringe {...props} />;
      case 'file_text': return <FileText {...props} />;
      default: return null;
    }
  };

  const statusStyle = COLORS.status[service.statusColor];
  
  const totalMinutes = Math.round((service.currentQueue * service.processingTimeMinutes) / service.activeCounters);
  
  const getFormattedWaitTime = () => {
    if (totalMinutes === 0) {
      return language === 'en' ? 'No Wait' : language === 'kn' ? 'ಕಾಯುವಿಕೆ ಇಲ್ಲ' : 'कोई प्रतीक्षा नहीं';
    }
    if (totalMinutes < 60) {
      const minLabel = language === 'en' ? 'min' : language === 'kn' ? 'ನಿಮಿಷ' : 'मिनट';
      return `${totalMinutes} ${minLabel}`;
    }
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;

    if (language === 'en') return `${hours}h ${mins > 0 ? `${mins}m` : ''}`;
    if (language === 'kn') return `${hours} ಗಂಟೆ ${mins > 0 ? `${mins} ನಿಮಿಷ` : ''}`;
    return `${hours} घंटे ${mins > 0 ? `${mins} मिनट` : ''}`;
  };

  return (
    <button onClick={onSelect} className="bg-white rounded-[32px] p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-between hover:scale-[1.02] active:scale-[0.98] transition-all group relative h-full min-h-[220px]">
      <div className="absolute top-4 right-4 flex items-center gap-1.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        <span className="text-[7px] font-black text-gray-400 uppercase tracking-widest">Live Node</span>
      </div>
      <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#000080] mt-2 group-hover:bg-[#FF9933]/10 transition-colors">
        {getIcon(service.icon)}
      </div>
      <div className="flex flex-col items-center text-center w-full mt-3">
        <h3 className="font-black text-gray-900 text-sm tracking-tight mb-1">{translateService(service.title, language)}</h3>
        {service.currentQueue > 0 ? (
          <div className="flex items-center gap-1.5 mb-3 bg-blue-50/50 px-3 py-1 rounded-full border border-blue-50">
            <Users size={12} className="text-[#000080]/60" />
            <span className="text-[11px] font-black text-[#000080]">
              {service.currentQueue} 
              <span className="text-[9px] font-bold text-gray-400 ml-1 uppercase">{language === 'en' ? 'waiting' : language === 'kn' ? 'ಸರತಿಯಲ್ಲಿದ್ದಾರೆ' : 'कतार में'}</span>
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 mb-3 bg-green-50/50 px-3 py-1 rounded-full border border-green-50">
            <span className="text-[9px] font-black text-green-600 uppercase tracking-widest">Available Now</span>
          </div>
        )}
      </div>
      <div className={`${statusStyle.bg} ${statusStyle.text} text-[9px] font-black px-4 py-2 rounded-2xl uppercase tracking-widest w-full text-center border border-current`}>
        {getFormattedWaitTime()}
      </div>
    </button>
  );
};

export default ServiceCard;
