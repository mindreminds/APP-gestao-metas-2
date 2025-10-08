import React from 'react';
import { TrophyIcon, ClipboardDocumentCheckIcon } from './icons';

interface EmptyStateProps {
    type: 'goals' | 'habits';
    title: string;
    message: string;
}

const illustrations: { [key in EmptyStateProps['type']]: React.ReactNode } = {
    goals: <TrophyIcon className="w-16 h-16 text-slate-600" />,
    habits: <ClipboardDocumentCheckIcon className="w-16 h-16 text-slate-600" />,
};

const EmptyState: React.FC<EmptyStateProps> = ({ type, title, message }) => {
    return (
        <div className="text-center py-16 px-4 bg-slate-900 border border-slate-800 rounded-xl shadow-sm">
            <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-slate-800 mb-6">
                {illustrations[type]}
            </div>
            <h3 className="text-xl font-bold text-slate-100">{title}</h3>
            <p className="text-slate-400 mt-2 max-w-md mx-auto">{message}</p>
        </div>
    );
};

export default EmptyState;