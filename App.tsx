
import React, { useState, useEffect } from 'react';
import { AppTab } from './types';
import Dashboard from './components/Dashboard';
import ChatBot from './components/ChatBot';
import ImageGenerator from './components/ImageGenerator';
import Trainings from './components/Trainings';
import Navigation from './components/Navigation';
import { WifiOff } from 'lucide-react';

const OfflineBanner: React.FC = () => (
  <div className="bg-amber-500 text-white text-[10px] font-bold py-1 px-4 flex items-center justify-center gap-2 animate-in slide-in-from-top duration-300">
    <WifiOff size={12} />
    OFFLINE MODE - AI FEATURES DISABLED
  </div>
);

const Profile: React.FC = () => (
  <div className="p-4 space-y-6">
    <header className="text-center py-8">
      <div className="w-24 h-24 bg-indigo-100 rounded-full mx-auto mb-4 border-4 border-white shadow-lg overflow-hidden">
        <img src="https://picsum.photos/200" alt="Avatar" className="w-full h-full object-cover" />
      </div>
      <h2 className="text-2xl font-bold">Alex Johnson</h2>
      <p className="text-slate-500">Premium Member</p>
    </header>

    <div className="space-y-2">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">Settings</h3>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden divide-y divide-slate-50">
        <button className="w-full text-left p-4 hover:bg-slate-50 transition-colors flex justify-between items-center">
          <span>Personal Information</span>
          <span className="text-slate-400">→</span>
        </button>
        <button className="w-full text-left p-4 hover:bg-slate-50 transition-colors flex justify-between items-center">
          <span>Workout Preferences</span>
          <span className="text-slate-400">→</span>
        </button>
        <button className="w-full text-left p-4 hover:bg-slate-50 transition-colors flex justify-between items-center">
          <span>Notification Settings</span>
          <span className="text-slate-400">→</span>
        </button>
      </div>
    </div>

    <div className="space-y-2">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">Account</h3>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden divide-y divide-slate-50">
        <button className="w-full text-left p-4 hover:bg-slate-50 transition-colors text-red-500 font-medium">
          Log Out
        </button>
      </div>
    </div>

    <div className="text-center py-4">
      <p className="text-[10px] text-slate-400">FitGemini v1.0.0 • Powered by Google Gemini</p>
    </div>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.DASHBOARD:
        return <Dashboard />;
      case AppTab.TRAININGS:
        return <Trainings isOnline={isOnline} />;
      case AppTab.CHAT:
        return <ChatBot isOnline={isOnline} />;
      case AppTab.IMAGES:
        return <ImageGenerator isOnline={isOnline} />;
      case AppTab.PROFILE:
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen pb-20 max-w-lg mx-auto bg-slate-50 shadow-2xl relative border-x border-slate-200 flex flex-col">
      {!isOnline && <OfflineBanner />}
      <main className={`flex-1 overflow-y-auto ${isOnline ? 'safe-top' : ''}`}>
        {renderContent()}
      </main>
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
