
import React from 'react';

interface SectionTitleProps {
    title: string;
    onAdd?: () => void;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, onAdd }) => (
    <div className="flex justify-between items-center border-b border-slate-200 pb-2 mb-4">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-[0.2em]">{title}</h3>
        {onAdd && (
            <button
                onClick={onAdd}
                className="p-1 text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
            </button>
        )}
    </div>
);
