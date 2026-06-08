
import React, { useState, useEffect } from 'react';
import { User, Language } from '../types';
import { t } from '../i18n';
import { COLORS } from '../constants';

interface LoginProps {
  language: Language;
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ language, onLogin }) => {
  const [loginType, setLoginType] = useState<'citizen' | 'official'>('citizen');
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: any;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleSendOTP = () => {
    if (!identifier || identifier.length < 5) {
      alert("Please enter a valid Number first.");
      return;
    }
    setOtpLoading(true);
    setTimeout(() => {
      setOtpLoading(false);
      setOtpSent(true);
      setTimer(30);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginType === 'citizen' && password !== '1234') {
      alert("Use demo code: 1234");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      const mockUser: User = {
        name: loginType === 'official' ? 'Officer Sharma' : (fullName || identifier || 'user name'),
        email: email || (loginType === 'citizen' ? 'citizen@example.com' : 'officer@gov.in'),
        phone: loginType === 'citizen' ? identifier : undefined,
        role: loginType,
        id: identifier || 'Blank',
        isVerified: true,
        emailNotifications: true,
        smsNotifications: true,
        pushNotifications: true,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${identifier || 'Arun'}`
      };
      onLogin(mockUser);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white animate-in fade-in duration-700 overflow-y-auto">
      {/* Flag Themed Header */}
      <div className="bg-gradient-to-b from-[#FF9933] to-white px-8 pt-16 pb-20 rounded-b-[60px] relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-24 border-8 border-[#000080]/5 rounded-full flex items-center justify-center opacity-10">
           <div className="w-full h-full border-t-2 border-[#000080] rounded-full animate-spin"></div>
        </div>
        
        <div className="flex items-center gap-5 mb-10 relative z-10">
          <div className="w-16 h-16 bg-[#000080] rounded-[24px] flex items-center justify-center border border-white/30 shadow-2xl shadow-[#000080]/20">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
             <h1 className="text-3xl font-black text-[#000080] leading-none tracking-tight">SmartGov</h1>
             <p className="text-[#000080]/60 font-black text-[10px] uppercase tracking-[0.3em] mt-1.5">Government of India</p>
          </div>
        </div>

        <div className="relative z-10 space-y-4 text-center">
          <h2 className="text-[#000080] text-xl font-black leading-tight">
            Digital India <br/>
            <span className="text-[#138808]">Citizen Access Node</span>
          </h2>
        </div>
      </div>

      {/* Form Area */}
      <div className="px-8 -mt-12 relative z-20 pb-12">
        <div className="bg-white rounded-[40px] p-8 shadow-2xl border border-gray-100 mb-8">
          <div className="flex bg-gray-100 p-1.5 rounded-3xl mb-10">
            <button 
              onClick={() => setLoginType('citizen')} 
              className={`flex-1 py-4 text-[10px] font-black rounded-2xl transition-all uppercase tracking-widest ${loginType === 'citizen' ? 'bg-white text-[#000080] shadow-lg border border-blue-50' : 'text-gray-400'}`}
            >
              {t('loginCitizen', language)}
            </button>
            <button 
              onClick={() => setLoginType('official')} 
              className={`flex-1 py-4 text-[10px] font-black rounded-2xl transition-all uppercase tracking-widest ${loginType === 'official' ? 'bg-white text-[#000080] shadow-lg border border-blue-50' : 'text-gray-400'}`}
            >
              {t('loginOfficial', language)}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {loginType === 'citizen' && (
              <div className="space-y-2 group">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-[#000080]">{t('fullName', language)}</label>
                <input 
                  type="text" 
                  required 
                  value={fullName} 
                  onChange={(e) => setFullName(e.target.value)} 
                  placeholder="user name" 
                  className="w-full bg-gray-50 border border-gray-100 p-5 rounded-[24px] outline-none focus:bg-white focus:border-[#000080] focus:ring-4 focus:ring-[#000080]/5 transition-all text-sm font-bold placeholder:text-gray-300" 
                />
              </div>
            )}

            <div className="space-y-2 group">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-[#000080]">
                {loginType === 'citizen' ? t('phoneAadhaar', language) : 'Officer Employee ID'}
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  required 
                  value={identifier} 
                  onChange={(e) => setIdentifier(e.target.value)} 
                  placeholder={loginType === 'citizen' ? 'Enter Number' : 'KA-NIC-7762'} 
                  className="w-full bg-gray-50 border border-gray-100 p-5 pr-24 rounded-[24px] outline-none focus:bg-white focus:border-[#000080] focus:ring-4 focus:ring-[#000080]/5 transition-all text-sm font-bold placeholder:text-gray-300" 
                />
                {loginType === 'citizen' && (
                  <button 
                    type="button" 
                    onClick={handleSendOTP} 
                    disabled={otpLoading || timer > 0} 
                    className="absolute right-2.5 top-2.5 bottom-2.5 px-5 bg-[#FF9933] text-white rounded-[18px] text-[10px] font-black uppercase disabled:bg-gray-200 disabled:text-gray-400 transition-all shadow-md active:scale-95"
                  >
                    {otpLoading ? "..." : timer > 0 ? `${timer}s` : t('verify', language)}
                  </button>
                )}
              </div>
            </div>

            {loginType === 'citizen' && otpSent && (
              <div className="animate-in slide-in-from-top-4 duration-500">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Authentication Code</label>
                <input 
                  type="text" 
                  required 
                  maxLength={4} 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder="1234" 
                  className="w-full bg-blue-50 border border-blue-100 p-5 rounded-[24px] outline-none focus:bg-white focus:border-[#000080] font-black text-center text-3xl tracking-[1em] shadow-inner" 
                />
                <p className="text-[10px] text-[#000080] font-bold mt-3 text-center">{t('demoCode', language)}</p>
              </div>
            )}

            <button 
              disabled={isLoading || (loginType === 'citizen' && !otpSent)} 
              className="w-full bg-[#138808] text-white py-6 rounded-[28px] font-black text-sm shadow-2xl shadow-[#138808]/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-40 mt-8 border-b-4 border-green-900"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  {t('enterDashboard', language)}
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center gap-8 opacity-50">
           <div className="flex justify-center items-center gap-10">
             <img src="https://upload.wikimedia.org/wikipedia/en/thumb/c/cf/Aadhaar_Logo.svg/1200px-Aadhaar_Logo.svg.png" className="h-8 grayscale object-contain" alt="Aadhaar" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/800px-Emblem_of_India.svg.png" className="h-10 grayscale object-contain" alt="Govt" />
             <div className="text-left font-black text-[#000080] uppercase text-[9px] leading-tight">Digital<br/>India</div>
           </div>
           <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] text-center leading-relaxed">
             Node: IND-QMS-BLR <br/>
             © National Informatics Centre
           </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
