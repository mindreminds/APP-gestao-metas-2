import React, { useState, useEffect } from 'react';
import { Habit, Goal } from '../types';
import Button from './Button';

interface HabitFormProps {
    habitToEdit?: Habit | null;
    // Fix: Updated the Omit type to also exclude `streak` and `last_completed_at` for new habits,
    // as these properties are managed by the parent component and not set in this form.
    onSave: (habit: Omit<Habit, 'id' | 'created_at' | 'is_completed_today' | 'streak' | 'last_completed_at'> | Habit) => void;
    onClose: () => void;
    goals: Goal[];
}

const HabitForm: React.FC<HabitFormProps> = ({ habitToEdit, onSave, onClose, goals }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily');
    const [goalId, setGoalId] = useState<number | undefined>(undefined);

    useEffect(() => {
        if (habitToEdit) {
            setName(habitToEdit.name);
            setDescription(habitToEdit.description || '');
            setFrequency(habitToEdit.frequency);
            setGoalId(habitToEdit.goalId);
        } else {
            setName('');
            setDescription('');
            setFrequency('daily');
            setGoalId(undefined);
        }
    }, [habitToEdit]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        const habitData = {
            name,
            description,
            frequency,
            goalId: goalId ? Number(goalId) : undefined,
        };

        if (habitToEdit) {
            onSave({ ...habitToEdit, ...habitData });
        } else {
            onSave(habitData);
        }
    };

    const activeGoals = goals.filter(g => !g.is_completed);
    
    const inputClasses = "mt-1 block w-full px-3 py-2 border border-slate-600 bg-slate-800 text-slate-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm";

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300">Nome do Hábito</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClasses}
                    placeholder="Ex: Beber 2L de água"
                    required
                />
            </div>
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-300">Descrição (Opcional)</label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className={inputClasses}
                    placeholder="Ex: Manter-se hidratado durante o dia"
                />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="frequency" className="block text-sm font-medium text-slate-300">Frequência</label>
                    <select
                        id="frequency"
                        value={frequency}
                        onChange={(e) => setFrequency(e.target.value as 'daily' | 'weekly' | 'monthly')}
                        className={inputClasses}
                    >
                        <option value="daily">Diariamente</option>
                        <option value="weekly">Semanalmente</option>
                        <option value="monthly">Mensalmente</option>
                    </select>
                </div>
                 <div>
                    <label htmlFor="goalId" className="block text-sm font-medium text-slate-300">Associar à Meta</label>
                    <select
                        id="goalId"
                        value={goalId || ''}
                        onChange={(e) => setGoalId(e.target.value ? Number(e.target.value) : undefined)}
                        className={`${inputClasses} disabled:bg-slate-700`}
                        disabled={activeGoals.length === 0}
                    >
                        <option value="">Nenhuma</option>
                        {activeGoals.map(goal => (
                            <option key={goal.id} value={goal.id}>{goal.title}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="flex justify-end space-x-3 pt-4">
                <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
                <Button type="submit">{habitToEdit ? 'Salvar Alterações' : 'Criar Hábito'}</Button>
            </div>
        </form>
    );
};

export default HabitForm;