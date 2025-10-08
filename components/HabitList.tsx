import React from 'react';
import { Habit } from '../types';
import HabitItem from './HabitItem';
import EmptyState from './EmptyState';

interface HabitListProps {
    habits: Habit[];
    onToggleComplete: (id: number) => void;
    onEdit: (habit: Habit) => void;
    onDelete: (id: number) => void;
}

const HabitList: React.FC<HabitListProps> = ({ habits, onToggleComplete, onEdit, onDelete }) => {
    if (habits.length === 0) {
        return (
            <EmptyState
                type="habits"
                title="Nenhum hábito por aqui ainda."
                message="Que tal começar um novo hábito hoje para construir um futuro melhor?"
            />
        );
    }

    return (
        <div className="space-y-4">
            {habits.map(habit => (
                <HabitItem
                    key={habit.id}
                    habit={habit}
                    onToggleComplete={onToggleComplete}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default HabitList;