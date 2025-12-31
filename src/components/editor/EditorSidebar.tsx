
import React from 'react';
import { ResumeData, Experience, Education, Skill } from '../../types';
import { PersonalInfoSection } from './sections/PersonalInfoSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { EducationSection } from './sections/EducationSection';
import { SkillsSection } from './sections/SkillsSection';

interface EditorSidebarProps {
    data: ResumeData;
    onPersonalInfoChange: (field: keyof ResumeData['personalInfo'], value: string) => void;
    onOptimize: (fieldKey: string, content: string, fieldLabel: string) => void;
    isOptimizing: Record<string, boolean>;
    onAddItem: (section: keyof ResumeData) => void;
    onRemoveItem: (section: keyof ResumeData, id: string) => void;
    onUpdateExperience: (id: string, field: keyof Experience, value: string) => void;
    onUpdateEducation: (id: string, field: keyof Education, value: string) => void;
    onUpdateSkill: (id: string, field: keyof Skill, value: string) => void;
}

export const EditorSidebar: React.FC<EditorSidebarProps> = ({
    data,
    onPersonalInfoChange,
    onOptimize,
    isOptimizing,
    onAddItem,
    onRemoveItem,
    onUpdateExperience,
    onUpdateEducation,
    onUpdateSkill
}) => {
    return (
        <aside className="h-full overflow-y-auto p-4 md:p-6 bg-white border-r border-slate-200 space-y-6 md:space-y-10 custom-scrollbar">
            <PersonalInfoSection
                personalInfo={data.personalInfo}
                onChange={onPersonalInfoChange}
                onOptimize={onOptimize}
                isOptimizing={isOptimizing}
            />
            <ExperienceSection
                experiences={data.experiences}
                onAdd={() => onAddItem('experiences')}
                onRemove={(id) => onRemoveItem('experiences', id)}
                onUpdate={onUpdateExperience}
                onOptimize={onOptimize}
                isOptimizing={isOptimizing}
            />
            <EducationSection
                educations={data.educations}
                onAdd={() => onAddItem('educations')}
                onRemove={(id) => onRemoveItem('educations', id)}
                onUpdate={onUpdateEducation}
            />
            <SkillsSection
                skills={data.skills}
                onAdd={() => onAddItem('skills')}
                onRemove={(id) => onRemoveItem('skills', id)}
                onUpdate={onUpdateSkill}
            />
        </aside>
    );
};
