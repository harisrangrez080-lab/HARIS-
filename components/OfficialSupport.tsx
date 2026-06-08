
import React, { useState, useMemo } from 'react';
import { SERVICES } from '../constants';
import { Service, Token } from '../types';

interface OfficialSupportProps {
  existingAppointments: Token[];
  onBook: (service: Service, bookingData: { isScheduled: boolean, date?: string, time?: string, residentName: string }) => void;
  onCancel: () => void;
}

const OfficialSupport: React.FC<OfficialSupportProps> = ({ existingAppointments, onBook, onCancel }) => {
  const [residentName, setResidentName] = useState('');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingType, setBookingType] = useState<'instant' | 'schedule'>('instant');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('');

  const slots = ['09:00 AM', '10:30 AM', '11:45 AM', '02:00 PM', '03:30 PM', '04:45 PM'];

  const busySlots = useMemo(() => {
    return existingAppointments
      .filter(app => app.appointmentDate === selectedDate)
      .map(app => app.appointmentTime);
  }, [selectedDate, existingAppointments]);

  return (
    <div className="flex flex-col animate-in slide-in-from-left duration-500 pb-10">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Manual Facilitation</h2>
        <p className="text-sm text-gray-500">Helping residents with assisted token registration.</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Resident Identity</label>
          <input 
            type="text" 
            value={residentName}
            onChange={(e) => setResidentName(e.target.value)}
            placeholder="e.g. Lakshmamma G."
            className="w-full bg-white border border-gray-200 p-5 rounded-[24px] outline-none focus:border-indigo-500 shadow-sm"
          />
        </div>

        <div className="flex bg-gray-100 p-1.5 rounded-[20px]">
          <button 
            onClick={() => setBookingType('instant')}
            className={`flex-1 py-3 text-[10px] font-black rounded-2xl transition-all uppercase tracking-widest ${bookingType === 'instant' ? 'bg-white text-indigo-600 shadow-md' : 'text-gray-400'}`}
          >
            Walk-in Token
          </button>
          <button 
            onClick={() => setBookingType('schedule')}
            className={`flex-1 py-3 text-[10px] font-black rounded-2xl transition-all uppercase tracking-widest ${bookingType === 'schedule' ? 'bg-white text-indigo-600 shadow-md' : 'text-gray-400'}`}
          >
            Scheduled Visit
          </button>
        </div>

        {bookingType === 'schedule' && (
           <div className="space-y-4 animate-in fade-in duration-300">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Appointment Date</label>
                <input 
                  type="date" 
                  min={new Date().toISOString().split('T')[0]}
                  value={selectedDate}
                  onChange={(e) => { setSelectedDate(e.target.value); setSelectedTime(''); }}
                  className="w-full bg-white border border-gray-200 p-4 rounded-2xl outline-none focus:border-indigo-500 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Select Time Slot</label>
                <div className="grid grid-cols-3 gap-2">
                   {slots.map(slot => {
                     const isBusy = busySlots.includes(slot);
                     const isSelected = selectedTime === slot;
                     return (
                       <button 
                         key={slot}
                         disabled={isBusy}
                         onClick={() => setSelectedTime(slot)}
                         className={`py-3 rounded-xl text-[10px] font-black border transition-all ${
                           isBusy 
                            ? 'bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed opacity-50' 
                            : isSelected 
                                ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' 
                                : 'bg-white border-gray-100 text-gray-600'
                         }`}
                       >
                         {slot}
                       </button>
                     );
                   })}
                </div>
              </div>
           </div>
        )}

        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Department/Service</label>
          <div className="grid grid-cols-2 gap-3">
            {SERVICES.map(svc => (
              <button 
                key={svc.id}
                onClick={() => setSelectedService(svc)}
                className={`p-4 rounded-2xl border text-left transition-all ${selectedService?.id === svc.id ? 'bg-indigo-50 border-indigo-500' : 'bg-white border-gray-100 shadow-sm'}`}
              >
                <p className={`font-bold text-xs ${selectedService?.id === svc.id ? 'text-indigo-700' : 'text-gray-700'}`}>{svc.title}</p>
                <p className="text-[9px] text-gray-400 mt-1 uppercase font-bold">{svc.waitTime}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-6 space-y-3">
          <button 
            disabled={!residentName || !selectedService || (bookingType === 'schedule' && !selectedTime)}
            onClick={() => selectedService && onBook(selectedService, { 
                isScheduled: bookingType === 'schedule',
                date: bookingType === 'schedule' ? selectedDate : undefined,
                time: bookingType === 'schedule' ? selectedTime : undefined,
                residentName: residentName 
            })}
            className="w-full bg-indigo-600 text-white py-5 rounded-3xl font-black text-sm shadow-xl shadow-indigo-200 disabled:opacity-30 disabled:shadow-none active:scale-95 transition-all"
          >
            {bookingType === 'instant' ? 'Generate Immediate Token' : 'Confirm Scheduled Slot'}
          </button>
          <button 
            onClick={onCancel}
            className="w-full text-gray-400 font-bold text-xs py-2 uppercase tracking-widest"
          >
            Cancel Registration
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfficialSupport;
