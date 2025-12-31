
import React from 'react';
import { TemplateType } from '../../types';

interface HeaderProps {
    template: TemplateType;
    setTemplate: (t: TemplateType) => void;
    onPrint: () => void;
    onExportJSON: () => void;
    onImportJSON: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Header: React.FC<HeaderProps> = ({ template, setTemplate, onPrint, onExportJSON, onImportJSON }) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    return (
        <header className="no-print sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 px-4 md:px-8 py-3 md:py-4 flex flex-wrap md:flex-nowrap justify-between items-center gap-4 transition-all duration-300">
            {/* Logo Section */}
            <div className="flex items-center gap-3 group cursor-default">
                <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative bg-indigo-600 p-2 md:p-2.5 rounded-xl shadow-lg shadow-indigo-200/50">
                        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                </div>
                <div className="flex flex-col">
                    <h1 className="text-lg md:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-900 tracking-tight leading-none">
                        Resume <span className="text-indigo-600">Craft</span>
                    </h1>
                    <span className="hidden md:block text-[9px] font-black text-indigo-500/80 uppercase tracking-[0.2em] leading-normal pt-0.5">
                        The Professional Edge
                    </span>
                </div>
            </div>

            {/* Main Controls */}
            <div className="flex items-center gap-3 md:gap-6 flex-wrap md:flex-nowrap flex-1 justify-end md:flex-none">
                {/* Template Navigator */}
                <div className="flex items-center bg-slate-100/80 p-1 rounded-xl border border-slate-200/50 order-last md:order-none w-full md:w-auto shadow-sm backdrop-blur-sm">
                    {(['modern', 'classic', 'minimalist', 'executive'] as TemplateType[]).map(t => (
                        <button
                            key={t}
                            onClick={() => setTemplate(t)}
                            className={`px-3 md:px-4 py-1.5 md:py-2 text-[10px] md:text-xs font-black rounded-lg capitalize transition-all duration-200 flex-1 md:flex-initial ${template === t
                                ? 'bg-white text-indigo-700 shadow-[0_2px_8px_rgba(0,0,0,0.08)] ring-1 ring-slate-200/50 transform scale-[1.02]'
                                : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                                }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                {/* Hidden Input */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    onChange={onImportJSON}
                    style={{ display: 'none' }}
                />

                {/* Action Buttons Group */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="group relative bg-white hover:bg-slate-50 text-slate-700 px-3 md:px-4 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all border border-slate-200 flex items-center gap-2 hover:border-slate-300"
                        title="Import JSON"
                    >
                        <div className="p-1 bg-slate-100 rounded-md group-hover:bg-indigo-50 transition-colors">
                            <svg className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                        </div>
                        <span className="hidden sm:inline">Import</span>
                    </button>

                    <button
                        onClick={onExportJSON}
                        className="group bg-white hover:bg-slate-50 text-slate-700 px-3 md:px-4 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all border border-slate-200 flex items-center gap-2 hover:border-slate-300"
                        title="Export JSON"
                    >
                        <div className="p-1 bg-slate-100 rounded-md group-hover:bg-emerald-50 transition-colors">
                            <svg className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                        </div>
                        <span className="hidden sm:inline">Export</span>
                    </button>

                    <div className="w-[1px] h-6 bg-slate-200 mx-1 hidden md:block"></div>

                    <button
                        onClick={onPrint}
                        className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-black transition-all shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.4)] flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        <span>Download PDF</span>
                    </button>
                </div>
            </div>
        </header>
    );
};
