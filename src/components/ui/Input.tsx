
import React from 'react';

interface InputProps {
    label: string;
    value: string;
    onChange: (val: string) => void;
    type?: 'text' | 'textarea' | 'email' | 'tel';
    placeholder?: string;
    onOptimize?: () => void;
    isLoading?: boolean;
}

export const Input: React.FC<InputProps> = ({
    label, value, onChange, type = 'text', placeholder, onOptimize, isLoading
}) => {
    return (
        <div className="space-y-1">
            <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</label>
                {onOptimize && (
                    <button
                        onClick={onOptimize}
                        disabled={isLoading || !value}
                        className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 disabled:text-slate-300 transition-colors flex items-center gap-1"
                    >
                        {isLoading ? (
                            <span className="animate-pulse">Optimizing...</span>
                        ) : (
                            <>
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                AI Optimize
                            </>
                        )}
                    </button>
                )}
            </div>
            {type === 'textarea' ? (
                <textarea
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    rows={4}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none bg-slate-50"
                />
            ) : (
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-slate-50"
                />
            )}
        </div>
    );
};
