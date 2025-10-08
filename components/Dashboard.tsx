import React, { useState, useEffect } from 'react';
import { Goal, Habit, GoalCategory } from '../types';
import { getMotivationalQuote } from '../services/geminiService';
import { SparklesIcon, TrophyIcon, ClipboardDocumentCheckIcon } from './icons';
import HabitItem from './HabitItem';

interface DashboardProps {
    goals: Goal[];
    habits: Habit[];
    setView: (view: 'goals' | 'habits') => void;
}

const MotivationalQuote: React.FC<{ activeCategories: GoalCategory[] }> = ({ activeCategories }) => {
    const [quote, setQuote] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchQuote = async () => {
            setIsLoading(true);
            // Fix: Explicitly type uniqueCategories as string[] to resolve type inference issue.
            const uniqueCategories: string[] = [...new Set(activeCategories)];
            const result = await getMotivationalQuote(uniqueCategories);
            setQuote(result);
            setIsLoading(false);
        };
        fetchQuote();
    }, [activeCategories]);

    return (
        <div className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white p-6 rounded-xl shadow-lg flex flex-col justify-center">
             <h3 className="font-bold text-lg mb-2 flex items-center">
                <SparklesIcon className="w-5 h-5 mr-2" />
                Frase do Dia
            </h3>
            {isLoading ? (
                 <div className="h-12 bg-white/20 animate-pulse rounded-md"></div>
            ) : (
                <p className="text-xl italic">"{quote}"</p>
            )}
        </div>
    );
};

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; onClick?: () => void }> = ({ title, value, icon, onClick }) => (
    <div 
        className={`bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md flex items-center space-x-4 ${onClick ? 'cursor-pointer hover:bg-slate-800/50 hover:border-slate-700 transition-colors' : ''}`}
        onClick={onClick}
    >
        <div className="bg-purple-900/40 p-3 rounded-lg text-purple-400">
            {icon}
        </div>
        <div>
            <p className="text-slate-400 text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-100">{value}</p>
        </div>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ goals, habits, setView }) => {
    const activeGoals = goals.filter(g => !g.is_completed);
    const habitsCompletedToday = habits.filter(h => h.is_completed_today).length;
    const habitsForToday = habits.filter(h => h.frequency === 'daily' && !h.is_completed_today);

    return (
        <div className="space-y-8 fade-in">
            <div>
                <h2 className="text-3xl font-bold text-white">Seu Dashboard</h2>
                <p className="text-slate-400 mt-1">Bem-vindo(a) de volta! Aqui está um resumo do seu progresso.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <MotivationalQuote activeCategories={activeGoals.map(g => g.category)} />
                </div>
                 <StatCard 
                    title="Metas Ativas" 
                    value={activeGoals.length} 
                    icon={<TrophyIcon className="w-6 h-6"/>}
                    onClick={() => setView('goals')}
                />
                <StatCard 
                    title="Hábitos Concluídos Hoje" 
                    value={habitsCompletedToday} 
                    icon={<ClipboardDocumentCheckIcon className="w-6 h-6"/>}
                    onClick={() => setView('habits')}
                />
            </div>
            
            <div>
                <h3 className="text-2xl font-bold text-slate-100 mb-4">Foco do Dia</h3>
                {habitsForToday.length > 0 ? (
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-sm space-y-3">
                         {habitsForToday.map(habit => (
                            <div key={habit.id} className="text-slate-300 font-medium p-3 bg-slate-800 rounded-lg">
                                {habit.name}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl shadow-sm text-center">
                        <p className="font-semibold text-lg text-slate-200">Parabéns!</p>
                        <p className="text-slate-400">Você já concluiu todos os seus hábitos diários de hoje.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;