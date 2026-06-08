
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ViewState, Token, Service, User, NotificationToast, Language, AppNotification } from './types';
import { SERVICES, COLORS } from './constants';
import Header from './components/Header';
import ServiceCard from './components/ServiceCard';
import TokenDetail from './components/TokenDetail';
import BottomNav from './components/BottomNav';
import Login from './components/Login';
import Profile from './components/Profile';
import ToastContainer from './components/ToastContainer';
import MitraAssistant from './components/MitraAssistant';
import BookingModal from './components/BookingModal';
import NotificationInbox from './components/NotificationInbox';
import Dashboard from './components/Dashboard';
import { getGroundedServiceInfo } from './services/geminiService';
import { t } from './i18n';
import { io } from 'socket.io-client';
// Fixed: Added missing Mic to lucide-react imports
import { Zap, Radio, Mic, LayoutDashboard } from 'lucide-react';

const socket = io(window.location.origin);

const BROADCASTS = [
  "Center A-101 efficiency increased by 15%",
  "New biometric node active in Koramangala",
  "Holiday schedule: Centers close 1pm on Friday",
  "System Sync complete for all Karnataka nodes"
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('login');
  const [activeToken, setActiveToken] = useState<Token | null>(null);
  const [history, setHistory] = useState<Token[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [groundedInfo, setGroundedInfo] = useState<any>(null);
  const [isLoadingGrounded, setIsLoadingGrounded] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [toasts, setToasts] = useState<NotificationToast[]>([]);
  const [isMitraActive, setIsMitraActive] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [broadcast, setBroadcast] = useState(BROADCASTS[0]);
  const [language, setLanguage] = useState<Language>('en');
  const [liveServices, setLiveServices] = useState<Service[]>(SERVICES.map(s => ({ ...s, currentQueue: 0 })));

  // Fetch live queue counts
  const fetchQueueCounts = useCallback(async (retries = 3) => {
    try {
      const res = await fetch('/api/queue-counts');
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const counts = await res.json();
      setLiveServices(prev => prev.map(s => ({
        ...s,
        currentQueue: counts[s.id] || 0
      })));
    } catch (e) {
      console.error('Failed to fetch queue counts', e);
      if (retries > 0) {
        setTimeout(() => fetchQueueCounts(retries - 1), 2000);
      }
    }
  }, []);

  // Socket listeners
  useEffect(() => {
    fetchQueueCounts();
    
    socket.on('new_registration', (reg) => {
      addToast(`New citizen registered: ${reg.name}`, 'info');
    });

    socket.on('new_token', (token) => {
      fetchQueueCounts(); // Refresh counts when a new token is issued
      if (token.residentName !== user?.name) {
        addToast(`New token issued for ${token.serviceName}`, 'success');
      }
    });

    return () => {
      socket.off('new_registration');
      socket.off('new_token');
    };
  }, [user, fetchQueueCounts]);

  // Simulation loop for queue movement
  useEffect(() => {
    const timer = setInterval(() => {
      setBroadcast(BROADCASTS[Math.floor(Math.random() * BROADCASTS.length)]);
      
      if (activeToken && activeToken.position > 0) {
        setActiveToken(prev => {
          if (!prev || prev.position <= 0) return prev;
          const newPos = prev.position - 1;
          const estTime = new Date(Date.now() + newPos * 10 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          return { ...prev, position: newPos, estTime: newPos === 0 ? 'NOW' : estTime, counter: newPos === 0 ? 'A1' : 'Waiting...' };
        });
      }
    }, 15000);
    return () => clearInterval(timer);
  }, [activeToken]);

  const addToast = (message: string, type: any) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    if (['sms', 'warning'].includes(type)) {
      setNotifications(prev => [{ id, title: 'Alert', message, timestamp: 'Just now', type: 'system', isRead: false }, ...prev]);
    }
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  };

  const handleBooking = async (service: Service) => {
    setIsSyncing(true);
    setSelectedService(null);
    await new Promise(r => setTimeout(r, 1500));
    
    const newToken: Token = {
      id: Math.random().toString(36).substr(2, 9),
      serviceId: service.id,
      serviceName: service.title,
      residentName: user?.name || 'Citizen',
      number: `${service.title[0]}${Math.floor(Math.random() * 900) + 100}`,
      position: service.currentQueue + 1,
      estTime: new Date(Date.now() + 45 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      counter: 'Waiting...',
      timestamp: new Date().toLocaleTimeString()
    };

    // Save token to server for real-time tracking
    try {
      await fetch('/api/tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newToken)
      });
    } catch (e) {
      console.error('Failed to sync token', e);
    }
    
    setActiveToken(newToken);
    setCurrentView('token');
    setIsSyncing(false);

    setIsLoadingGrounded(true);
    const info = await getGroundedServiceInfo(service.title, undefined, undefined, language);
    setGroundedInfo(info);
    setIsLoadingGrounded(false);
  };

  const handleLogin = async (u: User) => {
    setUser(u);
    setCurrentView('home');
    
    // Save registration to server
    try {
      await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(u)
      });
    } catch (e) {
      console.error('Failed to sync registration', e);
    }
  };

  if (currentView === 'login' && !user) {
    return <Login language={language} onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md mx-auto shadow-2xl relative overflow-hidden border-x border-gray-100">
      <Header 
        user={user} 
        language={language} 
        unreadCount={notifications.filter(n => !n.isRead).length}
        onOpenNotifications={() => setCurrentView('notifications')}
        onLogout={() => { setUser(null); setCurrentView('login'); }} 
      />
      <ToastContainer toasts={toasts} />
      
      {selectedService && (
        <BookingModal 
          service={selectedService} 
          userName={user?.name || ''} 
          onClose={() => setSelectedService(null)} 
          onConfirm={() => handleBooking(selectedService)} 
        />
      )}

      {isSyncing && (
        <div className="absolute inset-0 z-[100] bg-white/90 flex flex-col items-center justify-center text-[#000080]">
           <div className="w-12 h-12 border-4 border-[#000080]/20 border-t-[#000080] rounded-full animate-spin mb-4"></div>
           <p className="font-black text-sm uppercase">Securing Your Spot...</p>
        </div>
      )}

      <main className="flex-1 overflow-y-auto px-4 pt-6 pb-24">
        {currentView === 'home' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Namaste, {user?.name?.split(' ')[0]}</h2>
              <p className="text-sm text-[#138808] font-bold">City Node active: Bengaluru-IND</p>
            </div>

            <div className="bg-blue-600 p-4 rounded-[28px] text-white flex items-center gap-4 relative overflow-hidden shadow-lg">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                <Radio size={20} className="animate-pulse" />
              </div>
              <div className="flex-1">
                <p className="text-[9px] font-black uppercase tracking-widest opacity-80 mb-0.5">Live Broadcast</p>
                <p className="text-xs font-bold truncate pr-4">{broadcast}</p>
              </div>
              <Zap size={14} className="text-orange-400 shrink-0" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {liveServices.map(svc => (
                <ServiceCard key={svc.id} language={language} service={svc} onSelect={() => setSelectedService(svc)} />
              ))}
            </div>
          </div>
        )}

        {currentView === 'notifications' && (
          <NotificationInbox 
            notifications={notifications} 
            language={language} 
            onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))}
            onClearAll={() => setNotifications([])}
          />
        )}

        {currentView === 'token' && activeToken && (
          <TokenDetail 
            token={activeToken} 
            language={language}
            groundedInfo={groundedInfo}
            isLoadingGrounded={isLoadingGrounded}
            onCancel={() => { setActiveToken(null); setCurrentView('home'); }} 
            onFinish={() => { setHistory(prev => [activeToken, ...prev]); setActiveToken(null); setCurrentView('home'); }}
          />
        )}

        {currentView === 'profile' && user && (
          <Profile user={user} language={language} onLanguageChange={setLanguage} onUpdatePrefs={p => setUser({...user, ...p})} onLogout={() => setUser(null)} />
        )}

        {currentView === 'history' && (
          <div className="space-y-4">
             <h2 className="text-2xl font-black text-gray-900">Visit History</h2>
             {history.length === 0 ? <p className="text-center py-20 opacity-30 uppercase font-black tracking-widest text-[10px]">No Records Found</p> : 
               history.map(h => (
                 <div key={h.id} className="bg-white p-5 rounded-3xl border border-gray-100 flex justify-between items-center">
                    <div>
                      <p className="font-black text-gray-800">{h.serviceName}</p>
                      <p className="text-[10px] text-gray-400 uppercase font-bold mt-1">{h.timestamp}</p>
                    </div>
                    <span className="bg-green-100 text-green-700 text-[9px] font-black px-3 py-1 rounded-full uppercase">Completed</span>
                 </div>
               ))
             }
          </div>
        )}

        {currentView === 'dashboard' && (
          <Dashboard language={language} onBack={() => setCurrentView('home')} />
        )}
      </main>

      <BottomNav language={language} activeView={currentView} onChange={setCurrentView} hasActiveToken={!!activeToken} />
      
      {/* Dashboard Toggle Button */}
      <button 
        onClick={() => setCurrentView('dashboard')} 
        className="fixed bottom-24 left-6 w-12 h-12 bg-white border border-gray-100 rounded-full shadow-lg flex items-center justify-center text-gray-600 z-50 active:scale-95 transition-all"
      >
        <LayoutDashboard size={20} />
      </button>

      {isMitraActive && <MitraAssistant language={language} onClose={() => setIsMitraActive(false)} />}
      <button onClick={() => setIsMitraActive(true)} className="fixed bottom-24 right-6 w-16 h-16 bg-[#138808] rounded-full shadow-2xl flex items-center justify-center text-white z-50 border-4 border-white active:scale-95 transition-all">
        <Mic size={24} />
      </button>
    </div>
  );
};

export default App;
