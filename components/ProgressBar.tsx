import React from 'react';

interface ProgressBarProps {
    progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
    const cappedProgress = Math.min(Math.max(progress, 0), 100);
    const percentage = Math.round(cappedProgress);

    return (
        <div className="flex items-center space-x-3">
            <div className="w-full bg-slate-700 rounded-full h-3">
                <div
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 h-3 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${percentage}%` }}
                    aria-valuenow={percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                ></div>
            </div>
            <span className="text-sm font-semibold text-purple-300 w-12 text-right">{`${percentage}%`}</span>
        </div>
    );
};

export default ProgressBar;