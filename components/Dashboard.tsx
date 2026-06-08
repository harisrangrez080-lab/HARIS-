import React, { useEffect, useState } from 'react';
import { User, Token, Language } from '../types';
import { Users, Ticket, Clock, Activity, ArrowLeft } from 'lucide-react';

interface DashboardProps {
  language: Language;
  onBack: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ language, onBack }) => {
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [regRes, tokenRes] = await Promise.all([
        fetch('/api/registrations'),
        fetch('/api/tokens')
      ]);
      const regData = await regRes.json();
      const tokenData = await tokenRes.json();
      setRegistrations(regData);
      setTokens(tokenData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Poll for updates every 5 seconds as a fallback to sockets
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full bg-gray-50 animate-in slide-in-from-right duration-300">
      <div className="p-4 bg-white border-b border-gray-100 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <h2 className="text-xl font-black text-gray-900">Admin Dashboard</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center mb-3">
              <Users size={20} className="text-blue-600" />
            </div>
            <p className="text-2xl font-black text-gray-900">{registrations.length}</p>
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Total Registrations</p>
          </div>
          <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 bg-green-50 rounded-2xl flex items-center justify-center mb-3">
              <Ticket size={20} className="text-green-600" />
            </div>
            <p className="text-2xl font-black text-gray-900">{tokens.length}</p>
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Active Tokens</p>
          </div>
        </div>

        {/* Live Registrations */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest">Recent Registrations</h3>
            <Activity size={14} className="text-green-500 animate-pulse" />
          </div>
          
          {loading ? (
            <div className="py-10 flex justify-center">
              <div className="w-6 h-6 border-2 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
          ) : registrations.length === 0 ? (
            <div className="bg-white p-8 rounded-3xl border border-dashed border-gray-200 text-center">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">No active registrations</p>
            </div>
          ) : (
            <div className="space-y-2">
              {registrations.slice().reverse().map((reg) => (
                <div key={reg.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-900">{reg.name}</p>
                    <p className="text-[10px] text-gray-400 font-medium">{reg.email}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-blue-600 uppercase">{new Date(reg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    <span className="text-[8px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-bold uppercase">New</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Tokens */}
        <div className="space-y-3">
          <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest">Live Queue Status</h3>
          {tokens.length === 0 ? (
            <div className="bg-white p-8 rounded-3xl border border-dashed border-gray-200 text-center">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Queue is empty</p>
            </div>
          ) : (
            <div className="space-y-2">
              {tokens.slice().reverse().map((token) => (
                <div key={token.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white font-black text-lg">
                    {token.number}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{token.serviceName}</p>
                    <p className="text-[10px] text-gray-400 font-medium">Citizen: {token.residentName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-green-600 uppercase">Pos: {token.position}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">{token.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
