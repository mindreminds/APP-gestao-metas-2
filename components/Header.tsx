import React from 'react';
import { HomeIcon, TrophyIcon, ClipboardDocumentCheckIcon } from './icons';

export type View = 'dashboard' | 'goals' | 'habits';

interface HeaderProps {
    currentView: View;
    setCurrentView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
    const commonTabClasses = "flex items-center space-x-2 px-3 py-2 rounded-lg font-semibold text-sm transition-colors duration-200";
    const activeTabClasses = "bg-purple-600/20 text-purple-300";
    const inactiveTabClasses = "text-slate-400 hover:bg-slate-800 hover:text-slate-200";

    const tabs: { view: View; label: string; icon: React.ReactNode }[] = [
        { view: 'dashboard', label: 'Dashboard', icon: <HomeIcon className="w-5 h-5"/> },
        { view: 'goals', label: 'Metas', icon: <TrophyIcon className="w-5 h-5"/> },
        { view: 'habits', label: 'Hábitos', icon: <ClipboardDocumentCheckIcon className="w-5 h-5"/> },
    ];

    return (
        <header className="bg-slate-950/80 backdrop-blur-lg sticky top-0 z-40 border-b border-slate-800">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    <div className="flex items-center space-x-2">
                        <TrophyIcon className="w-8 h-8 text-purple-500"/>
                        <h1 className="text-2xl font-extrabold text-white tracking-tight">
                            Progresso
                        </h1>
                    </div>
                    <nav className="bg-slate-900 p-1 rounded-lg flex items-center space-x-1">
                        {tabs.map(tab => (
                             <button
                                key={tab.view}
                                onClick={() => setCurrentView(tab.view)}
                                className={`${commonTabClasses} ${currentView === tab.view ? activeTabClasses : inactiveTabClasses}`}
                            >
                                {tab.icon}
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;