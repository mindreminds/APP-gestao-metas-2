import React, { useState } from 'react';
import { Goal } from '../types';
import { suggestHabitsForGoal } from '../services/geminiService';
import Button from './Button';
import { PlusIcon, SparklesIcon } from './icons';

interface AISuggestionsProps {
    goal: Goal;
    onAddHabit: (habitName: string) => void;
}

const AISuggestions: React.FC<AISuggestionsProps> = ({ goal, onAddHabit }) => {
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFetchSuggestions = async () => {
        setIsLoading(true);
        setError(null);
        setSuggestions([]);
        try {
            const result = await suggestHabitsForGoal(goal.title, goal.description);
            if (result.length > 0) {
                setSuggestions(result);
            } else {
                setError("Não foi possível gerar sugestões. Tente novamente.");
            }
        } catch (err) {
            setError("Ocorreu um erro ao contatar a IA. Verifique sua chave de API.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="mt-4 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
            <h4 className="font-semibold text-purple-300 flex items-center">
                <SparklesIcon className="w-5 h-5 mr-2" />
                Sugestões da IA para alcançar sua meta
            </h4>

            {suggestions.length === 0 && !isLoading && (
                <div className="text-center mt-3">
                    <p className="text-sm text-slate-400 mb-3">Clique abaixo para gerar hábitos que podem te ajudar.</p>
                    <Button onClick={handleFetchSuggestions} variant="secondary">
                        Gerar Sugestões
                    </Button>
                </div>
            )}

            {isLoading && <div className="text-center p-4 text-slate-300">Gerando sugestões...</div>}
            
            {error && <div className="text-center p-4 text-red-400">{error}</div>}

            {suggestions.length > 0 && (
                <ul className="mt-3 space-y-2">
                    {suggestions.map((suggestion, index) => (
                        <li key={index} className="flex justify-between items-center bg-slate-800 p-2 rounded-md shadow-sm">
                            <span className="text-slate-300 text-sm">{suggestion}</span>
                            <button 
                                onClick={() => onAddHabit(suggestion)}
                                className="p-1 rounded-full text-purple-400 hover:bg-slate-700"
                                title="Adicionar como novo hábito"
                            >
                                <PlusIcon className="w-5 h-5"/>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default AISuggestions;