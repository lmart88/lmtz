import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'ziosk',
    company: 'Ziosk',
    tags: ['#AI', '#Responsive', '#ServiceIndustry'],
    projectTitle: 'Guest Experience Manager',
    description: 'Helping restaurant operators identify core operation issues within thousands of weekly guest surveys.',
    metrics: [
      { value: '100%', label: 'Comprehension' },
      { value: '83%', label: 'Task Completion' },
      { value: '3.5hrs/wk', label: 'Time Saved' },
    ],
    screenshot: '/assets/screenshot-ziosk.png',
    screenshotAlt: 'AI Insight Engine dashboard showing task management and analytics',
    demoVideo: 'https://lmtz.me/files/demo-ziosk-gem.mp4',
    url: 'https://3kzuoypi9mvfqrwb.public.blob.vercel-storage.com/casestudy-gem.pdf',
  },
  {
    id: 'cox-automotive',
    company: 'Cox Automotive',
    tags: ['#B2B', '#CustomerService', '#Automotive'],
    projectTitle: 'Enterprise Data Export',
    description: 'Empowering customer service teams with a robust enterprise solution for managing thousands of vehicle data points.',
    metrics: [
      { value: '100%', label: 'Task Completion' },
      { value: '+40%', label: 'Workflow Efficiency' },
      { value: '$3M', label: 'Cost Savings' },
    ],
    screenshot: '/assets/screenshot-cox.png',
    screenshotAlt: 'Enterprise data export interface showing inventory management table',
    demoVideo: 'https://lmtz.me/files/demo-cox-dataexport.mp4',
    url: 'https://3kzuoypi9mvfqrwb.public.blob.vercel-storage.com/casestudy-dataexports.pdf'
  },
  {
    id: 'nec',
    company: 'NEC',
    tags: ['#ProductDesign', '#Desktop & Kiosk', '#Travel'],
    projectTitle: 'Passenger Verification Kiosk',
    description: 'Optimizing the TSA & passenger verification process with a state-of-the-art facial recognition security kiosk interface.',
    metrics: [
      { value: '+33%', label: 'Operational Efficiency' },
      { value: '+30%', label: 'Verification Rate' },
      { value: '+99.98', label: 'Accuracy' },
    ],
    screenshot: '/assets/screenshot-nec.png',
    screenshotAlt: 'Passenger verification kiosk showing ID document capture interface',
    demoVideo: 'https://lmtz.me/files/demo-nec-passengerkiosk.mp4',
    url: 'https://3kzuoypi9mvfqrwb.public.blob.vercel-storage.com/casestudy-passengerkiosk.pdf'
  },
];
