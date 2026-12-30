import React from 'react';
import { AboutWindow } from './windows/AboutWindow';
import { ProjectsWindow } from './windows/ProjectsWindow';
import { SkillsWindow } from './windows/SkillsWindow';
import { EducationWindow } from './windows/EducationWindow';
import { ResumeWindow } from './windows/ResumeWindow';
import { ContactWindow } from './windows/ContactWindow';
import { AdminPanel } from './windows/AdminPanel';
import { WindowPreview } from './WindowPreview';

export function WindowContent({ app, onOpenApp }) {
  switch (app.id) {
    case 'about':
      return <AboutWindow onOpenApp={onOpenApp} />;
    case 'projects':
      return <ProjectsWindow onOpenApp={onOpenApp} />;
    case 'skills':
      return <SkillsWindow onOpenApp={onOpenApp} />;
    case 'education':
      return <EducationWindow onOpenApp={onOpenApp} />;
    case 'resume':
      return <ResumeWindow onOpenApp={onOpenApp} />;
    case 'contact':
      return <ContactWindow onOpenApp={onOpenApp} />;
    case 'admin':
      return <AdminPanel />;
    default:
      return <WindowPreview app={app} />;
  }
}
