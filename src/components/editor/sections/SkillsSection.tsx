
import React from 'react';
import { Skill } from '../../../types';
import { Input } from '../../ui/Input';
import { SectionTitle } from '../../ui/SectionTitle';

interface SkillsSectionProps {
    skills: Skill[];
    onAdd: () => void;
    onRemove: (id: string) => void;
    onUpdate: (id: string, field: keyof Skill, value: string) => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
    skills, onAdd, onRemove, onUpdate
}) => {
    return (
        <section>
            <SectionTitle title="Skills" onAdd={onAdd} />
            <div className="space-y-4">
                {skills.map((skill) => (
                    <div key={skill.id} className="relative p-4 border border-slate-100 rounded-lg bg-slate-50/50 group">
                        <button
                            onClick={() => onRemove(skill.id)}
                            className="absolute -top-2 -right-2 bg-red-100 text-red-600 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className="space-y-3">
                            <Input label="Category" value={skill.category} onChange={(v) => onUpdate(skill.id, 'category', v)} placeholder="Languages, Frameworks, etc." />
                            <Input label="Items" value={skill.items} onChange={(v) => onUpdate(skill.id, 'items', v)} placeholder="React, Node.js, TypeScript" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
