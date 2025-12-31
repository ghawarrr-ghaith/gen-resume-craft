
import React from 'react';
import { Education } from '../../../types';
import { Input } from '../../ui/Input';
import { SectionTitle } from '../../ui/SectionTitle';

interface EducationSectionProps {
    educations: Education[];
    onAdd: () => void;
    onRemove: (id: string) => void;
    onUpdate: (id: string, field: keyof Education, value: string) => void;
}

export const EducationSection: React.FC<EducationSectionProps> = ({
    educations, onAdd, onRemove, onUpdate
}) => {
    return (
        <section>
            <SectionTitle title="Education" onAdd={onAdd} />
            <div className="space-y-6">
                {educations.map((edu) => (
                    <div key={edu.id} className="relative p-4 border border-slate-100 rounded-lg bg-slate-50/50 group">
                        <button
                            onClick={() => onRemove(edu.id)}
                            className="absolute -top-2 -right-2 bg-red-100 text-red-600 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <Input label="School" value={edu.school} onChange={(v) => onUpdate(edu.id, 'school', v)} />
                            </div>
                            <div className="col-span-2">
                                <Input label="Degree" value={edu.degree} onChange={(v) => onUpdate(edu.id, 'degree', v)} />
                            </div>
                            <Input label="Start" value={edu.startDate} onChange={(v) => onUpdate(edu.id, 'startDate', v)} />
                            <Input label="End" value={edu.endDate} onChange={(v) => onUpdate(edu.id, 'endDate', v)} />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
