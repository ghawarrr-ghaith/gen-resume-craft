
import React from 'react';
import { ResumeData, Experience } from '../../../types';
import { Input } from '../../ui/Input';
import { SectionTitle } from '../../ui/SectionTitle';

interface ExperienceSectionProps {
    experiences: Experience[];
    onAdd: () => void;
    onRemove: (id: string) => void;
    onUpdate: (id: string, field: keyof Experience, value: string) => void;
    onOptimize: (fieldKey: string, content: string, fieldLabel: string) => void;
    isOptimizing: Record<string, boolean>;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
    experiences, onAdd, onRemove, onUpdate, onOptimize, isOptimizing
}) => {
    return (
        <section>
            <SectionTitle title="Work Experience" onAdd={onAdd} />
            <div className="space-y-8">
                {experiences.map((exp) => (
                    <div key={exp.id} className="relative p-4 border border-slate-100 rounded-lg bg-slate-50/50 group">
                        <button
                            onClick={() => onRemove(exp.id)}
                            className="absolute -top-2 -right-2 bg-red-100 text-red-600 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm border border-red-200"
                        >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <Input
                                    label="Company"
                                    value={exp.company}
                                    onChange={(v) => onUpdate(exp.id, 'company', v)}
                                />
                            </div>
                            <div className="col-span-2">
                                <Input
                                    label="Position"
                                    value={exp.position}
                                    onChange={(v) => onUpdate(exp.id, 'position', v)}
                                />
                            </div>
                            <Input
                                label="Start Date"
                                value={exp.startDate}
                                onChange={(v) => onUpdate(exp.id, 'startDate', v)}
                            />
                            <Input
                                label="End Date"
                                value={exp.endDate}
                                onChange={(v) => onUpdate(exp.id, 'endDate', v)}
                            />
                            <div className="col-span-2">
                                <Input
                                    label="Description"
                                    value={exp.description}
                                    onChange={(v) => onUpdate(exp.id, 'description', v)}
                                    type="textarea"
                                    onOptimize={() => onOptimize(`experience.${exp.id}`, exp.description, 'work experience bullet points')}
                                    isLoading={isOptimizing[`experience.${exp.id}`]}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
