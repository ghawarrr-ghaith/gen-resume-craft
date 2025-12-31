
import React, { useState } from 'react';
import { ResumeData, TemplateType, Experience, Education, Skill } from './types';
import { DEFAULT_RESUME_DATA } from './constants';
import { TemplateRenderer } from './components/preview/TemplateRenderer';
import { Header } from './components/layout/Header';
import { EditorSidebar } from './components/editor/EditorSidebar';
import { optimizeResumeContent } from './geminiService';

const useScalePreview = () => {
  const [scale, setScale] = useState(1);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.offsetWidth;
      // Standard A4 width is 210mm, which is ~794px at 96 DPI
      const A4_WIDTH_PX = 794;
      const PADDING = window.innerWidth < 768 ? 16 : 48;
      const availableWidth = containerWidth - (PADDING * 2);
      const newScale = Math.min(1, availableWidth / A4_WIDTH_PX);
      setScale(newScale);
    };

    const resizeObserver = new ResizeObserver(updateScale);
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => {
      window.removeEventListener('resize', updateScale);
      resizeObserver.disconnect();
    };
  }, []);

  return { scale, containerRef };
};

const App: React.FC = () => {
  const [data, setData] = useState<ResumeData>(DEFAULT_RESUME_DATA);
  const [template, setTemplate] = useState<TemplateType>('modern');
  const [isOptimizing, setIsOptimizing] = useState<Record<string, boolean>>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { scale, containerRef } = useScalePreview();

  const handlePersonalInfoChange = (field: keyof typeof data.personalInfo, value: string) => {
    setData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const handleOptimize = async (fieldKey: string, content: string, fieldLabel: string) => {
    setIsOptimizing(prev => ({ ...prev, [fieldKey]: true }));
    const optimized = await optimizeResumeContent(content, fieldLabel);

    // Logic to map the optimized content back to the state
    if (fieldKey === 'personalInfo.summary') {
      handlePersonalInfoChange('summary', optimized);
    } else if (fieldKey.startsWith('experience.')) {
      const id = fieldKey.split('.')[1];
      handleExperienceUpdate(id, 'description', optimized);
    }

    setIsOptimizing(prev => ({ ...prev, [fieldKey]: false }));
  };

  const addItem = (section: keyof ResumeData) => {
    const id = Date.now().toString();
    setData(prev => {
      const newData = { ...prev };
      if (section === 'experiences') {
        newData.experiences = [...prev.experiences, { id, company: '', position: '', startDate: '', endDate: '', description: '' }];
      } else if (section === 'educations') {
        newData.educations = [...prev.educations, { id, school: '', degree: '', startDate: '', endDate: '' }];
      } else if (section === 'skills') {
        newData.skills = [...prev.skills, { id, category: '', items: '' }];
      } else if (section === 'projects') {
        newData.projects = [...prev.projects, { id, name: '', link: '', description: '' }];
      }
      return newData;
    });
  };

  const removeItem = (section: keyof ResumeData, id: string) => {
    setData(prev => ({
      ...prev,
      [section]: (prev[section] as any[]).filter(item => item.id !== id)
    }));
  };

  const handleExperienceUpdate = (id: string, field: keyof Experience, value: string) => {
    setData(prev => ({
      ...prev,
      experiences: prev.experiences.map(e => e.id === id ? { ...e, [field]: value } : e)
    }));
  };

  const handleEducationUpdate = (id: string, field: keyof Education, value: string) => {
    setData(prev => ({
      ...prev,
      educations: prev.educations.map(e => e.id === id ? { ...e, [field]: value } : e)
    }));
  };

  const handleSkillUpdate = (id: string, field: keyof Skill, value: string) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.id === id ? { ...s, [field]: value } : s)
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `resume-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedData = JSON.parse(content) as ResumeData;

        // Validate the imported data structure
        if (!importedData.personalInfo || !importedData.experiences ||
          !importedData.educations || !importedData.skills || !importedData.projects) {
          throw new Error('Invalid resume data structure');
        }

        setData(importedData);
        alert('Resume data imported successfully!');
      } catch (error) {
        alert('Error importing JSON: Invalid file format');
        console.error('Import error:', error);
      }
    };
    reader.readAsText(file);
    // Reset the input value so the same file can be imported again
    event.target.value = '';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header
        template={template}
        setTemplate={setTemplate}
        onPrint={handlePrint}
        onExportJSON={handleExportJSON}
        onImportJSON={handleImportJSON}
      />

      {/* Mobile sidebar toggle button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden no-print fixed bottom-6 right-6 z-50 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg transition-all"
        aria-label="Toggle sidebar"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isSidebarOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Overlay for mobile when sidebar is open */}
        {isSidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Editor Sidebar */}
        <div className={`
          no-print fixed lg:relative inset-y-0 left-0 z-40 lg:z-auto
          transform transition-transform duration-300 ease-in-out lg:transform-none
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          w-full sm:w-96 lg:w-[450px]
        `}>
          <EditorSidebar
            data={data}
            onPersonalInfoChange={handlePersonalInfoChange}
            onOptimize={handleOptimize}
            isOptimizing={isOptimizing}
            onAddItem={addItem}
            onRemoveItem={removeItem}
            onUpdateExperience={handleExperienceUpdate}
            onUpdateEducation={handleEducationUpdate}
            onUpdateSkill={handleSkillUpdate}
          />
        </div>

        {/* Preview Area */}
        <section
          ref={containerRef}
          className="flex-1 bg-slate-200 overflow-y-auto overflow-x-hidden p-4 md:p-8 lg:p-12 flex justify-center custom-scrollbar print:p-0 print:bg-white print:overflow-visible"
        >
          <div
            className="print-container w-[210mm] min-w-[210mm] bg-white shadow-lg lg:shadow-2xl shadow-slate-300 print:shadow-none min-h-[297mm] h-fit origin-top transition-transform duration-200 flex-shrink-0"
            style={{
              transform: `scale(${scale})`,
              marginBottom: `${(1123 * scale) - 1123}px` // 1123px is approx 297mm at 96 DPI
            }}
          >
            <TemplateRenderer data={data} template={template} />
          </div>
        </section>

        <style>{`
          @page {
            size: A4;
            margin: 0;
          }
          @media print {
            html, body {
              width: 210mm;
              height: 297mm;
            }
            .print-container {
              transform: scale(1) !important;
              margin: 0 !important;
              padding: 0 !important;
              width: 210mm !important;
              min-width: 210mm !important;
              box-shadow: none !important;
              position: absolute !important;
              left: 0 !important;
              top: 0 !important;
            }
            body {
              background: white !important;
            }
            .no-print {
              display: none !important;
            }
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f5f9;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
          }
        `}</style>
      </main>
    </div>
  );
};

export default App;
