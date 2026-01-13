
import React, { useState } from 'react';
import { generateWorkoutPlan } from '../services/geminiService';
import { WorkoutPlan } from '../types';
import { Dumbbell, Plus, ChevronRight, Loader2, Sparkles, CheckCircle2, WifiOff } from 'lucide-react';

interface TrainingsProps {
  isOnline: boolean;
}

const Trainings: React.FC<TrainingsProps> = ({ isOnline }) => {
  const [loading, setLoading] = useState(false);
  const [goal, setGoal] = useState('');
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);

  const predefinedTrainings = [
    { title: 'Full Body HIIT', duration: '30 min', level: 'Intermediate', icon: '⚡' },
    { title: 'Core Crusher', duration: '15 min', level: 'All Levels', icon: '🔥' },
    { title: 'Upper Body Strength', duration: '45 min', level: 'Advanced', icon: '💪' },
    { title: 'Flow & Stretch', duration: '20 min', level: 'Beginner', icon: '🧘' },
  ];

  const handleGenerate = async () => {
    if (!goal.trim() || loading || !isOnline) return;
    setLoading(true);
    try {
      const result = await generateWorkoutPlan(goal);
      setPlan(result);
    } catch (err) {
      console.error(err);
      alert("Could not generate plan. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-8 pb-10">
      <header>
        <h1 className="text-2xl font-bold">Training Hub</h1>
        <p className="text-slate-500 text-sm">Explore workouts or create a custom plan.</p>
      </header>

      <section>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">AI Plan Generator</h3>
        <div className={`bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white shadow-xl transition-all ${!isOnline ? 'grayscale-[0.5] opacity-80' : ''}`}>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={20} className="text-indigo-200" />
            <span className="font-bold">Custom AI Routine</span>
          </div>
          <p className="text-indigo-100 text-sm mb-4">Describe your goal, equipment, and time. FitGemini builds the perfect plan.</p>
          <div className="relative mb-4">
            <input 
              type="text" 
              value={goal}
              disabled={!isOnline}
              onChange={(e) => setGoal(e.target.value)}
              placeholder={isOnline ? "e.g. Lose weight in 20 mins..." : "Offline - AI Generator disabled"}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm placeholder:text-white/40 focus:bg-white/20 focus:outline-none transition-all disabled:text-white/30"
            />
          </div>
          <button 
            onClick={handleGenerate}
            disabled={!goal.trim() || loading || !isOnline}
            className="w-full bg-white text-indigo-600 py-3 rounded-xl font-bold text-sm shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform disabled:opacity-50 disabled:bg-slate-200"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : (
              <>
                {!isOnline && <WifiOff size={18} />}
                {isOnline ? "Generate Plan" : "Offline Mode"}
              </>
            )}
          </button>
        </div>
      </section>

      {plan && (
        <section className="bg-white border border-indigo-100 rounded-3xl p-6 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{plan.title}</h2>
              <p className="text-slate-500 text-sm">{plan.description}</p>
            </div>
            <button onClick={() => setPlan(null)} className="text-slate-300 hover:text-slate-500">✕</button>
          </div>
          <div className="space-y-3">
            {plan.exercises.map((ex, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-2xl">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm">{ex.name}</h4>
                  <p className="text-xs text-slate-500">{ex.sets} sets • {ex.reps} • {ex.rest} rest</p>
                </div>
                <CheckCircle2 size={18} className="text-slate-300" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Popular Workouts</h3>
        <div className="grid grid-cols-1 gap-4">
          {predefinedTrainings.map((training, i) => (
            <button 
              key={i} 
              className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-indigo-200 transition-colors text-left"
            >
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl">
                {training.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900">{training.title}</h4>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{training.duration}</span>
                  <span>•</span>
                  <span>{training.level}</span>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Trainings;
