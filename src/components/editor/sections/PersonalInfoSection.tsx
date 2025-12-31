
import React from 'react';
import { ResumeData } from '../../../types';
import { Input } from '../../ui/Input';
import { SectionTitle } from '../../ui/SectionTitle';

interface PersonalInfoSectionProps {
    personalInfo: ResumeData['personalInfo'];
    onChange: (field: keyof ResumeData['personalInfo'], value: string) => void;
    onOptimize: (fieldKey: string, content: string, fieldLabel: string) => void;
    isOptimizing: Record<string, boolean>;
}

export const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({
    personalInfo, onChange, onOptimize, isOptimizing
}) => {
    return (
        <section>
            <SectionTitle title="Personal Information" />
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <Input
                        label="Full Name"
                        value={personalInfo.fullName}
                        onChange={(v) => onChange('fullName', v)}
                        placeholder="John Doe"
                    />
                </div>
                <div className="col-span-2">
                    <Input
                        label="Job Title"
                        value={personalInfo.jobTitle}
                        onChange={(v) => onChange('jobTitle', v)}
                        placeholder="Software Engineer"
                    />
                </div>
                <Input label="Email" value={personalInfo.email} onChange={(v) => onChange('email', v)} type="email" />
                <Input label="Phone" value={personalInfo.phone} onChange={(v) => onChange('phone', v)} type="tel" />
                <Input label="Location" value={personalInfo.location} onChange={(v) => onChange('location', v)} />
                <Input label="LinkedIn" value={personalInfo.linkedin} onChange={(v) => onChange('linkedin', v)} />
                <div className="col-span-2">
                    <Input
                        label="Professional Summary"
                        value={personalInfo.summary}
                        onChange={(v) => onChange('summary', v)}
                        type="textarea"
                        onOptimize={() => onOptimize('personalInfo.summary', personalInfo.summary, 'professional summary')}
                        isLoading={isOptimizing['personalInfo.summary']}
                    />
                </div>
            </div>
        </section>
    );
};
