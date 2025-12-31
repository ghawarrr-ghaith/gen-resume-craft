
import { ResumeData } from './types';

export const DEFAULT_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: 'Alex Johnson',
    email: 'alex.j@example.com',
    phone: '+1 555 123 4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexjohnson',
    website: 'alexjohnson.dev',
    jobTitle: 'Senior Software Engineer',
    summary: 'Experienced software engineer with 8+ years of expertise in building scalable web applications. Passionate about AI integration, performance optimization, and mentoring junior developers.'
  },
  experiences: [
    {
      id: '1',
      company: 'TechCorp Solutions',
      position: 'Lead Backend Developer',
      startDate: '2020-01',
      endDate: 'Present',
      description: '• Architected and implemented a microservices ecosystem serving 5M+ monthly users.\n• Improved API response times by 40% through strategic caching and DB indexing.\n• Led a team of 6 engineers in delivering high-priority product features.'
    }
  ],
  educations: [
    {
      id: '1',
      school: 'University of Technology',
      degree: 'B.S. in Computer Science',
      startDate: '2012-09',
      endDate: '2016-06'
    }
  ],
  skills: [
    { id: '1', category: 'Languages', items: 'TypeScript, Python, Go, Rust, Java' },
    { id: '2', category: 'Frameworks', items: 'React, Node.js, FastAPI, Spring Boot' },
    { id: '3', category: 'Tools', items: 'Docker, Kubernetes, AWS, Terraform' }
  ],
  projects: [
    {
      id: '1',
      name: 'E-commerce Engine',
      link: 'github.com/alex/engine',
      description: 'Built a custom high-concurrency checkout system handling 10k transactions per second.'
    }
  ]
};
