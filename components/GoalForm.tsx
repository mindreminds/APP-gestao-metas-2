import React, { useState, useEffect } from 'react';
import { Goal, GoalCategory } from '../types';
import Button from './Button';

interface GoalFormProps {
    goalToEdit?: Goal | null;
    onSave: (goal: Omit<Goal, 'id' | 'created_at' | 'is_completed'> | Goal) => void;
    onClose: () => void;
}

const GoalForm: React.FC<GoalFormProps> = ({ goalToEdit, onSave, onClose }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [category, setCategory] = useState<GoalCategory>(GoalCategory.PERSONAL);
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        if (goalToEdit) {
            setTitle(goalToEdit.title);
            setDescription(goalToEdit.description || '');
            setDueDate(goalToEdit.due_date || '');
            setCategory(goalToEdit.category);
            setIsCompleted(goalToEdit.is_completed)
        } else {
            setTitle('');
            setDescription('');
            setDueDate('');
            setCategory(GoalCategory.PERSONAL);
            setIsCompleted(false);
        }
    }, [goalToEdit]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        const goalData = {
            title,
            description,
            due_date: dueDate || undefined,
            category,
        };

        if (goalToEdit) {
            onSave({ ...goalToEdit, ...goalData, is_completed: isCompleted });
        } else {
            onSave(goalData);
        }
    };
    
    const inputClasses = "mt-1 block w-full px-3 py-2 border border-slate-600 bg-slate-800 text-slate-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm";

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-slate-300">Título da Meta</label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={inputClasses}
                    placeholder="Ex: Aprender um novo idioma"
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
                    placeholder="Ex: Estudar espanhol por 30 minutos todos os dias."
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="dueDate" className="block text-sm font-medium text-slate-300">Data de Conclusão (Opcional)</label>
                    <input
                        type="date"
                        id="dueDate"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className={inputClasses}
                    />
                </div>
                <div>
                    <label htmlFor="category" className="block text-sm font-medium text-slate-300">Categoria</label>
                    <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as GoalCategory)}
                        className={inputClasses}
                    >
                        {Object.values(GoalCategory).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>
            
            {goalToEdit && (
                 <div>
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            checked={isCompleted}
                            onChange={(e) => setIsCompleted(e.target.checked)}
                            className="h-4 w-4 text-purple-500 bg-slate-700 border-slate-600 rounded focus:ring-purple-600"
                        />
                        <span className="ml-2 text-sm text-slate-300">Meta concluída</span>
                    </label>
                </div>
            )}

            <div className="flex justify-end space-x-3 pt-4">
                <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
                <Button type="submit">{goalToEdit ? 'Salvar Alterações' : 'Criar Meta'}</Button>
            </div>
        </form>
    );
};

export default GoalForm;