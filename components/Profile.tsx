
import React from 'react';
import { User, Language } from '../types';
import { t } from '../i18n';
import { Mail, MessageSquare, Zap } from 'lucide-react';

interface ProfileProps {
  user: User;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onUpdatePrefs: (prefs: Partial<User>) => void;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, language, onLanguageChange, onUpdatePrefs, onLogout }) => {
  return (
    <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 mb-6">
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full border-4 border-blue-50 p-1 mb-4 shadow-lg">
            <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
          </div>
          <h2 className="text-xl font-black text-gray-900">{user.name}</h2>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{user.role} ID: {user.id}</p>
        </div>

        <div className="space-y-6">
          {/* Language Selection */}
          <div>
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">{t('langSelect', language)}</h3>
            <div className="flex bg-gray-50 p-1.5 rounded-2xl gap-2">
              <button 
                onClick={() => onLanguageChange('en')}
                className={`flex-1 py-3 text-[10px] font-black rounded-xl transition-all uppercase tracking-widest ${language === 'en' ? 'bg-white text-[#0056D2] shadow-sm border border-blue-50' : 'text-gray-400'}`}
              >
                English
              </button>
              <button 
                onClick={() => onLanguageChange('kn')}
                className={`flex-1 py-3 text-[10px] font-black rounded-xl transition-all uppercase tracking-widest ${language === 'kn' ? 'bg-white text-[#0056D2] shadow-sm border border-blue-50' : 'text-gray-400'}`}
              >
                ಕನ್ನಡ
              </button>
              <button 
                onClick={() => onLanguageChange('hi')}
                className={`flex-1 py-3 text-[10px] font-black rounded-xl transition-all uppercase tracking-widest ${language === 'hi' ? 'bg-white text-[#0056D2] shadow-sm border border-blue-50' : 'text-gray-400'}`}
              >
                हिंदी
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Notification Preferences</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl cursor-pointer active:scale-95 transition-all border border-transparent hover:border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">Email Alerts</p>
                    <p className="text-[10px] text-gray-400 font-medium tracking-tight">Digital tokens & summaries</p>
                  </div>
                </div>
                <input 
                  type="checkbox" 
                  className="w-6 h-6 accent-blue-600 rounded-lg cursor-pointer"
                  checked={user.emailNotifications}
                  onChange={(e) => onUpdatePrefs({ emailNotifications: e.target.checked })}
                />
              </label>

              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl cursor-pointer active:scale-95 transition-all border border-transparent hover:border-emerald-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">SMS Alerts</p>
                    <p className="text-[10px] text-gray-400 font-medium tracking-tight">Turn nearing & delay warnings</p>
                  </div>
                </div>
                <input 
                  type="checkbox" 
                  className="w-6 h-6 accent-emerald-600 rounded-lg cursor-pointer"
                  checked={user.smsNotifications}
                  onChange={(e) => onUpdatePrefs({ smsNotifications: e.target.checked })}
                />
              </label>

              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl cursor-pointer active:scale-95 transition-all border border-transparent hover:border-orange-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
                    <Zap size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">Push Updates</p>
                    <p className="text-[10px] text-gray-400 font-medium tracking-tight">Real-time network announcements</p>
                  </div>
                </div>
                <input 
                  type="checkbox" 
                  className="w-6 h-6 accent-orange-500 rounded-lg cursor-pointer"
                  checked={user.pushNotifications}
                  onChange={(e) => onUpdatePrefs({ pushNotifications: e.target.checked })}
                />
              </label>
            </div>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="w-full mt-10 py-4 bg-red-50 text-red-600 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] active:scale-95 transition-all border border-red-100"
        >
          {t('logout', language)}
        </button>
      </div>

      <div className="p-8 text-center bg-blue-600 rounded-[32px] text-white">
        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">{t('securityStatus', language)}</p>
        <div className="flex items-center justify-center gap-2">
          <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
          <span className="text-sm font-bold tracking-tight">{t('verifiedAadhaar', language)}</span>
        </div>
      </div>
    </div>
  );
};

export default Profile;
