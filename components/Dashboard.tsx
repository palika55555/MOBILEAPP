
import React from 'react';
import { Activity, Flame, Timer, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Steps', value: '8,432', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Calories', value: '450 kcal', icon: Flame, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Duration', value: '45 min', icon: Timer, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Intensity', value: 'High', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="p-4 space-y-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, Athlete!</h1>
        <p className="text-slate-500">Your fitness journey is progressing well.</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className={`${stat.bg} p-4 rounded-2xl border border-white shadow-sm`}>
            <div className={`p-2 rounded-lg inline-block ${stat.bg} ${stat.color} mb-2`}>
              <stat.icon size={20} />
            </div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-lg font-bold mb-2">Today's AI Workout</h3>
          <p className="text-indigo-100 text-sm mb-4">A custom high-intensity interval training session designed specifically for your goals.</p>
          <button className="bg-white text-indigo-600 px-6 py-2 rounded-full font-bold text-sm shadow-lg active:scale-95 transition-transform">
            Start Now
          </button>
        </div>
        <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-10">
           <Activity size={160} />
        </div>
      </div>

      <section>
        <h2 className="text-lg font-bold mb-4">Recent Achievements</h2>
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center p-3 bg-white rounded-xl border border-slate-100">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mr-4">
                🏆
              </div>
              <div className="flex-1">
                <div className="font-semibold">Consistent Streak</div>
                <div className="text-xs text-slate-400">7 days in a row</div>
              </div>
              <div className="text-xs font-bold text-indigo-600">+50 XP</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
