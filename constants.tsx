
import React from 'react';
import type { Project, Experience, Skill, Certification } from './types';

// --- ICONS ---
const NetworkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const ComputerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
);
const TroubleshootIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
);
const AdminIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066 2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);

// --- SKILLS ---
export const TECHNICAL_SKILLS: Skill[] = [
    { name: 'Networking and Systems', icon: <NetworkIcon /> },
    { name: 'Computer Fundamentals', icon: <ComputerIcon /> },
    { name: 'Troubleshooting', icon: <TroubleshootIcon /> },
    { name: 'Systems Administration', icon: <AdminIcon /> },
];

export const SOFT_SKILLS: Skill[] = [
    { name: 'Attention to Detail', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg> },
    { name: 'Communication', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg> },
    { name: 'Adaptability', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> },
    { name: 'Time Management', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
];

// --- CERTIFICATIONS ---
const CapacitiIcon = () => (
    <div className="h-8 w-8 rounded-full bg-primary-pink/10 flex items-center justify-center font-bold text-primary-pink">C</div>
);
const BostonIcon = () => (
    <div className="h-8 w-8 rounded-full bg-accent-gold/10 flex items-center justify-center font-bold text-accent-gold">B</div>
);

export const CERTIFICATIONS: Certification[] = [
    {
      name: 'Artificial Intelligence (AI) Bootcamp',
      issuer: 'Capaciti & Coursera',
      icon: <CapacitiIcon />,
      url: 'https://coursera.org/share/6fa016b1afed6145d2fab556369672c3',
    },
    {
      name: 'Fundamentals of ICT',
      issuer: 'Boston City Campus',
      icon: <BostonIcon />,
    },
];

// --- EXPERIENCE ---
export const EXPERIENCE: Experience[] = [
  {
    date: '2025',
    title: 'IT Support Intern',
    company: 'Capaciti',
    description: 'Provided comprehensive technical support to end-users, managing hardware and software installations, troubleshooting system issues, and maintaining network stability. Actively contributed to improving IT infrastructure and resolving support tickets efficiently.',
    tags: ['Technical Support', 'System Maintenance', 'Troubleshooting', 'User Support', 'Hardware Installation', 'Software Configuration'],
  },
];

// --- PROJECTS ---
export const PROJECTS: Project[] = [
  {
    title: 'Online Professional Resume',
    description: 'A dynamic and interactive online resume built with React, showcasing my skills and experience in a modern, web-based format. Fully responsive and designed for easy navigation.',
    tags: ['React', 'TypeScript', 'HTML/CSS', 'UI/UX'],
    repoUrl: 'https://github.com/MbaliVilakazi97/resume',
  },
  {
    title: 'Hygiene Content Website',
    description: 'A clean and informative multi-page website developed to present hygiene-related content. Built with a focus on clear UI and deployed on Vercel for fast, reliable access.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    liveUrl: 'https://hygiene-content.vercel.app/',
    repoUrl: 'https://github.com/MbaliVilakazi97/hygiene-content',
  },
  {
    title: 'Sentiment Analysis of Twitter Data',
    description: 'A data science project performing sentiment analysis on Twitter data using Python, NLTK, and other data science libraries. The analysis is documented in a Jupyter Notebook.',
    tags: ['Python', 'NLTK', 'Pandas', 'Jupyter'],
    repoUrl: 'https://github.com/MbaliVilakazi97/Sentiment-Analysis',
  },
];
