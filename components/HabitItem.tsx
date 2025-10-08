import React from 'react';
import { Habit } from '../types';
import { EditIcon, TrashIcon, FireIcon } from './icons';

interface HabitItemProps {
    habit: Habit;
    onToggleComplete: (id: number) => void;
    onEdit: (habit: Habit) => void;
    onDelete: (id: number) => void;
}

const HabitItem: React.FC<HabitItemProps> = ({ habit, onToggleComplete, onEdit, onDelete }) => {
    const frequencyMap = {
        daily: 'Diário',
        weekly: 'Semanal',
        monthly: 'Mensal'
    };

    return (
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-sm flex items-center space-x-4 transition-all hover:shadow-lg hover:border-slate-700 hover:scale-[1.02]">
            <input
                type="checkbox"
                checked={habit.is_completed_today}
                onChange={() => onToggleComplete(habit.id)}
                className="h-6 w-6 rounded-md border-slate-600 bg-slate-800 text-purple-500 focus:ring-purple-600 cursor-pointer flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
                <p className={`font-semibold text-lg truncate ${habit.is_completed_today ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                    {habit.name}
                </p>
                {habit.description && <p className="text-sm text-slate-400 truncate">{habit.description}</p>}
                <div className="flex items-center space-x-4 mt-2">
                     <span className="text-xs text-purple-300 bg-purple-900/50 px-2.5 py-1 rounded-full font-medium">
                        {frequencyMap[habit.frequency]}
                    </span>
                    {habit.frequency === 'daily' && habit.streak > 0 && (
                        <div className="flex items-center text-sm font-semibold text-orange-400">
                            <FireIcon className="w-4 h-4 mr-1" />
                            {habit.streak} {habit.streak > 1 ? 'dias' : 'dia'}
                        </div>
                    )}
                </div>
            </div>
            <div className="flex items-center space-x-1">
                <button onClick={() => onEdit(habit)} className="text-slate-400 hover:text-purple-400 p-2 rounded-full hover:bg-slate-800 transition-colors">
                    <EditIcon />
                </button>
                <button onClick={() => onDelete(habit.id)} className="text-slate-400 hover:text-red-400 p-2 rounded-full hover:bg-slate-800 transition-colors">
                    <TrashIcon />
                </button>
            </div>
        </div>
    );
};

export default HabitItem;