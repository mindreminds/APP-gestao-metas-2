import React from 'react';
import { Goal } from '../types';
import { EditIcon, TrashIcon } from './icons';
import AISuggestions from './AISuggestions';
import ProgressBar from './ProgressBar';

interface GoalItemProps {
    goal: Goal;
    onToggleComplete: (id: number) => void;
    onEdit: (goal: Goal) => void;
    onDelete: (id: number) => void;
    onAddHabit: (habitName: string, goalId: number) => void;
    progress: number;
    linkedHabitsCount: number;
    completedHabitsCount: number;
}

const GoalItem: React.FC<GoalItemProps> = ({ goal, onToggleComplete, onEdit, onDelete, onAddHabit, progress, linkedHabitsCount, completedHabitsCount }) => {
    const categoryStyles: { [key: string]: { bg: string; text: string; border: string } } = {
        "Saúde": { bg: "bg-green-900/50", text: "text-green-300", border: "border-green-500" },
        "Finanças": { bg: "bg-blue-900/50", text: "text-blue-300", border: "border-blue-500" },
        "Carreira": { bg: "bg-purple-900/50", text: "text-purple-300", border: "border-purple-500" },
        "Pessoal": { bg: "bg-yellow-900/50", text: "text-yellow-300", border: "border-yellow-500" },
        "Educação": { bg: "bg-indigo-900/50", text: "text-indigo-300", border: "border-indigo-500" },
        "Outro": { bg: "bg-slate-700", text: "text-slate-300", border: "border-slate-500" },
    };

    const style = categoryStyles[goal.category];

    return (
        <div className={`bg-slate-900 p-5 rounded-xl shadow-md transition-all hover:shadow-lg hover:shadow-purple-900/20 hover:scale-[1.02] border border-slate-800 hover:border-slate-700 border-l-4 ${style.border}`}>
            <div className="flex items-start space-x-4">
                <input
                    type="checkbox"
                    checked={goal.is_completed}
                    onChange={() => onToggleComplete(goal.id)}
                    className="h-6 w-6 rounded-md border-slate-600 bg-slate-800 text-purple-500 focus:ring-purple-600 mt-1 cursor-pointer flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                    <p className={`font-bold text-lg ${goal.is_completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                        {goal.title}
                    </p>
                    {goal.description && <p className="text-sm text-slate-400 mt-1">{goal.description}</p>}
                    <div className="mt-3 flex items-center flex-wrap gap-2 text-sm text-slate-400">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${style.bg} ${style.text}`}>
                            {goal.category}
                        </span>
                        {goal.due_date && <span className="text-xs">Vence em: {new Date(goal.due_date).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}</span>}
                    </div>
                </div>
                <div className="flex flex-col items-center space-y-1">
                    <button onClick={() => onEdit(goal)} className="text-slate-400 hover:text-purple-400 p-2 rounded-full hover:bg-slate-800 transition-colors" aria-label={`Editar meta ${goal.title}`}>
                        <EditIcon />
                    </button>
                    <button onClick={() => onDelete(goal.id)} className="text-slate-400 hover:text-red-400 p-2 rounded-full hover:bg-slate-800 transition-colors" aria-label={`Excluir meta ${goal.title}`}>
                        <TrashIcon />
                    </button>
                </div>
            </div>
            
            {linkedHabitsCount > 0 && !goal.is_completed && (
                <div className="mt-4 pl-10">
                    <div className="flex justify-between items-center mb-1">
                        <h5 className="text-sm font-medium text-slate-300">Progresso dos Hábitos</h5>
                        <span className="text-sm font-medium text-slate-400">{completedHabitsCount} / {linkedHabitsCount}</span>
                    </div>
                    <ProgressBar progress={progress} />
                </div>
            )}

            {!goal.is_completed && <AISuggestions goal={goal} onAddHabit={(habitName) => onAddHabit(habitName, goal.id)}/>}
        </div>
    );
};

export default GoalItem;