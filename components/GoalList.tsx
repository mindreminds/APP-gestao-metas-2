import React from 'react';
import { Goal, Habit } from '../types';
import GoalItem from './GoalItem';
import EmptyState from './EmptyState';

interface GoalListProps {
    goals: Goal[];
    habits: Habit[];
    onToggleComplete: (id: number) => void;
    onEdit: (goal: Goal) => void;
    onDelete: (id: number) => void;
    onAddHabit: (habitName: string, goalId: number) => void;
}

const GoalList: React.FC<GoalListProps> = ({ goals, habits, onToggleComplete, onEdit, onDelete, onAddHabit }) => {
    if (goals.length === 0) {
        return (
            <EmptyState
                type="goals"
                title="Você ainda não tem metas."
                message="Clique no botão '+' para adicionar sua primeira meta e começar sua jornada!"
            />
        );
    }

    const incompleteGoals = goals.filter(g => !g.is_completed);
    const completedGoals = goals.filter(g => g.is_completed);

    const renderGoal = (goal: Goal) => {
        const linkedHabits = habits.filter(h => h.goalId === goal.id);
        const completedHabits = linkedHabits.filter(h => h.is_completed_today);
        const progress = linkedHabits.length > 0
            ? (completedHabits.length / linkedHabits.length) * 100
            : 0;

        return (
            <GoalItem
                key={goal.id}
                goal={goal}
                onToggleComplete={onToggleComplete}
                onEdit={onEdit}
                onDelete={onDelete}
                onAddHabit={onAddHabit}
                progress={progress}
                linkedHabitsCount={linkedHabits.length}
                completedHabitsCount={completedHabits.length}
            />
        );
    };

    return (
        <div className="space-y-8">
            {incompleteGoals.length > 0 && (
                <div>
                    <h2 className="text-2xl font-bold text-slate-100 mb-4">Metas Ativas</h2>
                    <div className="space-y-4">
                        {incompleteGoals.map(renderGoal)}
                    </div>
                </div>
            )}
            {completedGoals.length > 0 && (
                 <div>
                    <h2 className="text-2xl font-bold text-slate-100 mb-4">Metas Concluídas</h2>
                    <div className="space-y-4">
                        {completedGoals.map(renderGoal)}
                    </div>
                </div>
            )}
        </div>
    );
};

export default GoalList;