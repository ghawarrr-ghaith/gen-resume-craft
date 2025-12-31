
import React from 'react';
import { ResumeData, TemplateType } from '../../types';

interface Props {
  data: ResumeData;
  template: TemplateType;
}

const ModernTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
  <div className="p-8 bg-white min-h-[297mm] text-slate-800">
    <header className="border-b-4 border-indigo-600 pb-6 mb-6">
      <h1 className="text-4xl font-bold text-slate-900 tracking-tight">{data.personalInfo.fullName}</h1>
      <p className="text-xl text-indigo-600 font-medium mt-1">{data.personalInfo.jobTitle}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4 text-sm text-slate-500">
        <span>{data.personalInfo.email}</span>
        <span>{data.personalInfo.phone}</span>
        <span>{data.personalInfo.location}</span>
        {data.personalInfo.linkedin && <span>{data.personalInfo.linkedin}</span>}
      </div>
    </header>

    <div className="grid grid-cols-3 gap-8">
      <div className="col-span-2 space-y-8">
        <section>
          <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-600 mb-3">Professional Summary</h2>
          <p className="text-sm leading-relaxed text-slate-700">{data.personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-600 mb-3 border-b border-slate-200 pb-1">Experience</h2>
          <div className="space-y-6">
            {data.experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-900">{exp.position}</h3>
                  <span className="text-xs font-semibold text-slate-500">{exp.startDate} - {exp.endDate}</span>
                </div>
                <p className="text-sm text-indigo-500 font-medium mb-2">{exp.company}</p>
                <div className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                  {exp.description}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-600 mb-3 border-b border-slate-200 pb-1">Skills</h2>
          <div className="space-y-4">
            {data.skills.map((skill) => (
              <div key={skill.id}>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-tighter mb-1">{skill.category}</h4>
                <p className="text-sm text-slate-600 leading-snug">{skill.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-600 mb-3 border-b border-slate-200 pb-1">Education</h2>
          <div className="space-y-4">
            {data.educations.map((edu) => (
              <div key={edu.id}>
                <h3 className="text-sm font-bold text-slate-900 leading-tight">{edu.degree}</h3>
                <p className="text-sm text-slate-600">{edu.school}</p>
                <p className="text-xs text-slate-400">{edu.startDate} - {edu.endDate}</p>
              </div>
            ))}
          </div>
        </section>

        {data.projects.length > 0 && (
          <section>
            <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-600 mb-3 border-b border-slate-200 pb-1">Projects</h2>
            <div className="space-y-4">
              {data.projects.map((proj) => (
                <div key={proj.id}>
                  <h3 className="text-sm font-bold text-slate-900">{proj.name}</h3>
                  <p className="text-xs text-indigo-500 truncate mb-1">{proj.link}</p>
                  <p className="text-xs text-slate-600 leading-snug">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  </div>
);

const ClassicTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
  <div className="p-12 bg-white min-h-[297mm] font-serif text-slate-900">
    <div className="text-center mb-8 border-b-2 border-slate-900 pb-6">
      <h1 className="text-4xl uppercase tracking-widest font-bold mb-2">{data.personalInfo.fullName}</h1>
      <div className="text-sm tracking-wide space-x-2 text-slate-600">
        <span>{data.personalInfo.location}</span>
        <span>•</span>
        <span>{data.personalInfo.phone}</span>
        <span>•</span>
        <span>{data.personalInfo.email}</span>
      </div>
      {data.personalInfo.website && <div className="text-xs mt-1 italic text-slate-400">{data.personalInfo.website}</div>}
    </div>

    <section className="mb-8">
      <h2 className="text-sm font-bold uppercase tracking-[0.2em] border-b border-slate-300 mb-4 pb-1">Professional Summary</h2>
      <p className="text-sm leading-relaxed italic">{data.personalInfo.summary}</p>
    </section>

    <section className="mb-8">
      <h2 className="text-sm font-bold uppercase tracking-[0.2em] border-b border-slate-300 mb-4 pb-1">Experience</h2>
      <div className="space-y-6">
        {data.experiences.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-base">{exp.company}</span>
              <span className="text-sm italic">{exp.startDate} – {exp.endDate}</span>
            </div>
            <div className="font-semibold text-sm italic mb-2 text-slate-700">{exp.position}</div>
            <div className="text-sm leading-relaxed text-slate-800 ml-4 whitespace-pre-line">
              {exp.description}
            </div>
          </div>
        ))}
      </div>
    </section>

    <div className="grid grid-cols-2 gap-12">
      <section>
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] border-b border-slate-300 mb-4 pb-1">Skills</h2>
        <div className="space-y-2">
          {data.skills.map((skill) => (
            <div key={skill.id} className="text-sm">
              <span className="font-bold">{skill.category}:</span> {skill.items}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] border-b border-slate-300 mb-4 pb-1">Education</h2>
        <div className="space-y-4">
          {data.educations.map((edu) => (
            <div key={edu.id}>
              <div className="font-bold text-sm">{edu.school}</div>
              <div className="text-sm">{edu.degree}</div>
              <div className="text-xs italic text-slate-500">{edu.startDate} – {edu.endDate}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

const MinimalistTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
  <div className="p-10 bg-white min-h-[297mm] text-zinc-900 font-sans">
    <div className="mb-12">
      <h1 className="text-5xl font-light tracking-tight mb-2">{data.personalInfo.fullName}</h1>
      <p className="text-zinc-400 font-medium tracking-wide uppercase text-sm">{data.personalInfo.jobTitle}</p>
      <div className="mt-4 flex gap-6 text-xs text-zinc-400">
        <span>{data.personalInfo.email}</span>
        <span>{data.personalInfo.phone}</span>
        <span>{data.personalInfo.location}</span>
      </div>
    </div>

    <div className="space-y-12">
      <section className="grid grid-cols-4 gap-4">
        <div className="col-span-1 text-zinc-300 text-xs font-bold uppercase tracking-widest pt-1">About</div>
        <div className="col-span-3 text-sm text-zinc-600 leading-relaxed font-light">{data.personalInfo.summary}</div>
      </section>

      <section className="grid grid-cols-4 gap-4">
        <div className="col-span-1 text-zinc-300 text-xs font-bold uppercase tracking-widest pt-1">Experience</div>
        <div className="col-span-3 space-y-8">
          {data.experiences.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-medium text-base text-zinc-900">{exp.position}</h3>
                <span className="text-[10px] text-zinc-300 font-bold uppercase tracking-tighter">{exp.startDate} - {exp.endDate}</span>
              </div>
              <p className="text-sm text-zinc-400 mb-3">{exp.company}</p>
              <div className="text-sm text-zinc-500 leading-relaxed whitespace-pre-line italic">
                {exp.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-4 gap-4">
        <div className="col-span-1 text-zinc-300 text-xs font-bold uppercase tracking-widest pt-1">Expertise</div>
        <div className="col-span-3 flex flex-wrap gap-x-8 gap-y-4">
          {data.skills.map((skill) => (
            <div key={skill.id}>
              <div className="text-[10px] uppercase tracking-widest text-zinc-400 mb-1">{skill.category}</div>
              <div className="text-sm text-zinc-700">{skill.items}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-4 gap-4">
        <div className="col-span-1 text-zinc-300 text-xs font-bold uppercase tracking-widest pt-1">Academic</div>
        <div className="col-span-3 flex flex-col gap-4">
          {data.educations.map((edu) => (
            <div key={edu.id}>
              <div className="text-sm text-zinc-900 font-medium">{edu.degree}</div>
              <div className="text-sm text-zinc-500">{edu.school}</div>
              <div className="text-[10px] text-zinc-400">{edu.startDate} – {edu.endDate}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

const ExecutiveTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
  <div className="p-12 bg-white min-h-[297mm] text-slate-800">
    <div className="flex flex-col items-center border-b border-slate-800 pb-8 mb-8">
      <h1 className="text-3xl font-bold uppercase tracking-widest text-slate-900">{data.personalInfo.fullName}</h1>
      <p className="text-sm uppercase tracking-widest text-slate-500 mt-2">{data.personalInfo.jobTitle}</p>
      <div className="flex gap-4 mt-4 text-xs tracking-widest text-slate-600">
        <span>{data.personalInfo.location}</span>
        <span>|</span>
        <span>{data.personalInfo.phone}</span>
        <span>|</span>
        <span>{data.personalInfo.email}</span>
      </div>
    </div>

    <div className="space-y-10">
      <section>
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 bg-slate-100 p-2 mb-4">Core Profile</h2>
        <p className="text-sm leading-relaxed text-slate-700">{data.personalInfo.summary}</p>
      </section>

      <section>
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 bg-slate-100 p-2 mb-4">Professional History</h2>
        <div className="space-y-6">
          {data.experiences.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between font-bold text-sm text-slate-900 mb-1">
                <span>{exp.company}</span>
                <span>{exp.startDate} – {exp.endDate}</span>
              </div>
              <div className="text-sm text-slate-600 font-semibold mb-2">{exp.position}</div>
              <div className="text-sm leading-relaxed text-slate-700 whitespace-pre-line pl-4 border-l border-slate-200">
                {exp.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-8">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 bg-slate-100 p-2 mb-4">Capabilities</h2>
          <div className="space-y-3">
            {data.skills.map((skill) => (
              <div key={skill.id}>
                <div className="text-xs font-bold uppercase tracking-tighter text-slate-400">{skill.category}</div>
                <div className="text-sm text-slate-700">{skill.items}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 bg-slate-100 p-2 mb-4">Academic Background</h2>
          <div className="space-y-4">
            {data.educations.map((edu) => (
              <div key={edu.id}>
                <div className="text-sm font-bold text-slate-900">{edu.degree}</div>
                <div className="text-sm text-slate-600">{edu.school}</div>
                <div className="text-xs text-slate-400 font-medium">{edu.startDate} – {edu.endDate}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  </div>
);

export const TemplateRenderer: React.FC<Props> = ({ data, template }) => {
  switch (template) {
    case 'modern': return <ModernTemplate data={data} />;
    case 'classic': return <ClassicTemplate data={data} />;
    case 'minimalist': return <MinimalistTemplate data={data} />;
    case 'executive': return <ExecutiveTemplate data={data} />;
    default: return <ModernTemplate data={data} />;
  }
};
