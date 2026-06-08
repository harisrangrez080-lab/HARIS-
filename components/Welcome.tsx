
import React from 'react';

interface WelcomeProps {
  onProceed: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onProceed }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-20%] w-[300px] h-[300px] bg-blue-50 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-[5%] left-[-10%] w-[250px] h-[250px] bg-indigo-50 rounded-full blur-3xl opacity-60"></div>

      <div className="flex-1 flex flex-col px-8 pt-16 pb-12 relative z-10">
        {/* Logo Section */}
        <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="w-16 h-16 bg-[#0056D2] rounded-[24px] flex items-center justify-center mb-6 shadow-2xl shadow-blue-200">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-4xl font-black text-gray-900 leading-tight tracking-tight">
            Government <br />
            <span className="text-[#0056D2]">Simplified.</span>
          </h1>
          <p className="mt-4 text-gray-500 font-medium text-lg max-w-[280px]">
            The next generation of Citizen services for a Digital India.
          </p>
        </div>

        {/* Feature List */}
        <div className="space-y-8 flex-1 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
              <svg className="w-6 h-6 text-[#0056D2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-black text-gray-900 text-sm uppercase tracking-wider">Zero Wait Queue</h3>
              <p className="text-gray-500 text-sm mt-1 leading-relaxed">Book slots and track your turn in real-time from anywhere.</p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center shrink-0 border border-indigo-100">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0 a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
            <div>
              <h3 className="font-black text-gray-900 text-sm uppercase tracking-wider">Mitra AI Support</h3>
              <p className="text-gray-500 text-sm mt-1 leading-relaxed">Instant answers in your language for documentation and process help.</p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center shrink-0 border border-green-100">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h3 className="font-black text-gray-900 text-sm uppercase tracking-wider">Secure Identity</h3>
              <p className="text-gray-500 text-sm mt-1 leading-relaxed">Encrypted data sync with Aadhaar and Official Govt Databases.</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-auto pt-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          <button 
            onClick={onProceed}
            className="w-full bg-[#0056D2] text-white py-6 rounded-[32px] font-black text-lg shadow-2xl shadow-blue-500/40 active:scale-95 transition-all flex items-center justify-center gap-3 border-b-4 border-blue-800"
          >
            Get Started
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          
          <p className="text-center mt-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">
            SmartGov e-Seva Initiative
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
