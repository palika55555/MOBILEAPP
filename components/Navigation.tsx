
import React from 'react';
import { AppTab } from '../types';
import { LayoutDashboard, MessageSquare, Image as ImageIcon, User, Dumbbell } from 'lucide-react';

interface NavigationProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: AppTab.DASHBOARD, label: 'Home', icon: LayoutDashboard },
    { id: AppTab.TRAININGS, label: 'Trainings', icon: Dumbbell },
    { id: AppTab.CHAT, label: 'Coach', icon: MessageSquare },
    { id: AppTab.IMAGES, label: 'Create', icon: ImageIcon },
    { id: AppTab.PROFILE, label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 safe-bottom z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
              activeTab === id ? 'text-indigo-600' : 'text-slate-400'
            }`}
          >
            <Icon size={22} strokeWidth={activeTab === id ? 2.5 : 2} />
            <span className="text-[9px] mt-1 font-medium whitespace-nowrap">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
