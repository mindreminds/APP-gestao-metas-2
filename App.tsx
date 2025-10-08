import React, { useState, useEffect } from 'react';
import { Goal, Habit, GoalCategory } from './types';
import Header, { View } from './components/Header';
import GoalList from './components/GoalList';
import HabitList from './components/HabitList';
import Modal from './components/Modal';
import GoalForm from './components/GoalForm';
import HabitForm from './components/HabitForm';
import { PlusIcon } from './components/icons';
import Dashboard from './components/Dashboard';
import { isSameDay, isYesterday, isBeforeToday } from './utils/date';

type ModalContent = { type: 'goal'; goal?: Goal } | { type: 'habit'; habit?: Habit } | null;

// Initial mock data
const initialGoals: Goal[] = [
    { id: 1, title: 'Aprender React com TypeScript', description: 'Concluir um curso e criar um projeto pessoal.', due_date: '2024-12-31', category: GoalCategory.EDUCATION, is_completed: false, created_at: new Date().toISOString() },
    { id: 2, title: 'Correr 5km', description: 'Treinar 3 vezes por semana para a corrida local.', due_date: '2024-09-15', category: GoalCategory.HEALTH, is_completed: true, created_at: new Date().toISOString() },
];

const initialHabits: Habit[] = [
    { id: 1, name: 'Meditar por 10 minutos', description: 'Usar um app de meditação guiada.', frequency: 'daily', is_completed_today: true, created_at: new Date().toISOString(), goalId: undefined, streak: 3, last_completed_at: new Date().toISOString() },
    { id: 2, name: 'Ler 20 páginas de um livro', frequency: 'daily', is_completed_today: false, created_at: new Date().toISOString(), goalId: 1, streak: 0, last_completed_at: null },
    { id: 3, name: 'Estudar TypeScript por 1 hora', frequency: 'daily', is_completed_today: true, created_at: new Date().toISOString(), goalId: 1, streak: 1, last_completed_at: new Date().toISOString() },
    { id: 4, name: 'Revisar o orçamento semanal', frequency: 'weekly', is_completed_today: false, created_at: new Date().toISOString(), streak: 0, last_completed_at: null },
];

function App() {
    const [currentView, setCurrentView] = useState<View>('dashboard');
    const [goals, setGoals] = useState<Goal[]>(initialGoals);
    const [habits, setHabits] = useState<Habit[]>(initialHabits);
    const [modalContent, setModalContent] = useState<ModalContent>(null);
    
    useEffect(() => {
        // Simulate daily reset for habits
        const today = new Date();
        const updatedHabits = habits.map(habit => {
            const lastCompletion = habit.last_completed_at ? new Date(habit.last_completed_at) : null;
            let newIsCompletedToday = habit.is_completed_today;
            let newStreak = habit.streak;

            if (lastCompletion && isBeforeToday(lastCompletion)) {
                newIsCompletedToday = false;
                if (habit.frequency === 'daily' && !isYesterday(lastCompletion)) {
                    newStreak = 0;
                }
            }
            return { ...habit, is_completed_today: newIsCompletedToday, streak: newStreak };
        });
        setHabits(updatedHabits);
    }, []);

    const handleSaveGoal = (goalData: Omit<Goal, 'id' | 'created_at' | 'is_completed'> | Goal) => {
        if ('id' in goalData) {
            setGoals(goals.map(g => g.id === goalData.id ? { ...g, ...goalData } : g));
        } else {
            const newGoal: Goal = {
                id: Date.now(),
                ...goalData,
                is_completed: false,
                created_at: new Date().toISOString(),
            };
            setGoals([newGoal, ...goals]);
        }
        setModalContent(null);
    };
    
    const handleDeleteGoal = (id: number) => {
        setGoals(goals.filter(g => g.id !== id));
        setHabits(habits.map(h => h.goalId === id ? { ...h, goalId: undefined } : h));
    };

    const handleToggleGoalComplete = (id: number) => {
        setGoals(goals.map(g => g.id === id ? { ...g, is_completed: !g.is_completed } : g));
    };

    const handleSaveHabit = (habitData: Omit<Habit, 'id' | 'created_at' | 'is_completed_today' | 'streak' | 'last_completed_at'> | Habit) => {
        if ('id' in habitData) {
            setHabits(habits.map(h => h.id === habitData.id ? { ...h, ...habitData } : h));
        } else {
            const newHabit: Habit = {
                id: Date.now(),
                ...habitData,
                is_completed_today: false,
                created_at: new Date().toISOString(),
                streak: 0,
                last_completed_at: null,
            };
            setHabits([newHabit, ...habits]);
        }
        setModalContent(null);
    };

    const handleDeleteHabit = (id: number) => {
        setHabits(habits.filter(h => h.id !== id));
    };

    const handleToggleHabitComplete = (id: number) => {
        setHabits(habits.map(h => {
            if (h.id === id) {
                const isCompleting = !h.is_completed_today;
                const updatedHabit = { ...h, is_completed_today: isCompleting };

                if (h.frequency === 'daily') {
                    if (isCompleting) {
                        const lastCompletion = h.last_completed_at ? new Date(h.last_completed_at) : null;
                        if (lastCompletion && isYesterday(lastCompletion)) {
                            updatedHabit.streak++;
                        } else {
                            updatedHabit.streak = 1;
                        }
                        updatedHabit.last_completed_at = new Date().toISOString();
                    } else {
                        // Revert streak if un-checking on the same day
                         const lastCompletion = h.last_completed_at ? new Date(h.last_completed_at) : null;
                         if(lastCompletion && isSameDay(lastCompletion, new Date())) {
                             updatedHabit.streak = Math.max(0, h.streak - 1);
                             // This part is tricky, we don't know the "previous" last_completed_at.
                             // For simplicity, we'll just decrease the streak. The daily reset logic will fix it if it stays unchecked.
                         }
                    }
                }
                return updatedHabit;
            }
            return h;
        }));
    };
    
    const handleAddHabitFromSuggestion = (habitName: string, goalId: number) => {
        const newHabit: Habit = {
            id: Date.now(),
            name: habitName,
            frequency: 'daily',
            is_completed_today: false,
            created_at: new Date().toISOString(),
            goalId: goalId,
            streak: 0,
            last_completed_at: null,
        };
        setHabits([newHabit, ...habits]);
        setCurrentView('habits');
    };

    const openModalForNew = () => {
        if (currentView === 'goals') {
            setModalContent({ type: 'goal' });
        } else {
            setModalContent({ type: 'habit' });
        }
    };

    const renderContent = () => {
        switch(currentView) {
            case 'dashboard':
                return <Dashboard goals={goals} habits={habits} setView={setCurrentView} />;
            case 'goals':
                return <GoalList 
                            goals={goals}
                            habits={habits}
                            onEdit={(goal) => setModalContent({ type: 'goal', goal })}
                            onDelete={handleDeleteGoal}
                            onToggleComplete={handleToggleGoalComplete}
                            onAddHabit={handleAddHabitFromSuggestion}
                        />;
            case 'habits':
                return <HabitList 
                            habits={habits}
                            onEdit={(habit) => setModalContent({ type: 'habit', habit })}
                            onDelete={handleDeleteHabit}
                            onToggleComplete={handleToggleHabitComplete}
                        />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
            <Header currentView={currentView} setCurrentView={setCurrentView} />
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {renderContent()}
            </main>

            {currentView !== 'dashboard' && (
                <button
                    onClick={openModalForNew}
                    className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 rounded-full shadow-lg hover:from-purple-700 hover:to-indigo-700 transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500"
                    aria-label={currentView === 'goals' ? 'Adicionar nova meta' : 'Adicionar novo hábito'}
                >
                    <PlusIcon className="w-8 h-8" />
                </button>
            )}
            
            <Modal
                isOpen={!!modalContent}
                onClose={() => setModalContent(null)}
                title={modalContent?.type === 'goal' ? (modalContent.goal ? 'Editar Meta' : 'Nova Meta') : (modalContent?.habit ? 'Editar Hábito' : 'Novo Hábito')}
            >
                {modalContent?.type === 'goal' && (
                    <GoalForm 
                        goalToEdit={modalContent.goal}
                        onSave={handleSaveGoal}
                        onClose={() => setModalContent(null)}
                    />
                )}
                {modalContent?.type === 'habit' && (
                    <HabitForm
                        habitToEdit={modalContent.habit}
                        onSave={handleSaveHabit}
                        onClose={() => setModalContent(null)}
                        goals={goals}
                    />
                )}
            </Modal>
        </div>
    );
}

export default App;