import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'ziosk',
    company: 'Ziosk',
    tags: ['#AI-Innovation', '#Responsive', '#ServiceIndustry'],
    projectTitle: 'AI Insight Engine',
    description: 'Identifying core operational issues in thousands of guest feedback.',
    metrics: [
      { value: '100%', label: 'Comprehension' },
      { value: '83%', label: 'Task Completion' },
      { value: '3.5hrs/wk', label: 'Time Saved' },
    ],
    screenshot: '/assets/screenshot-ziosk.png',
    screenshotAlt: 'AI Insight Engine dashboard showing task management and analytics',
    url: 'https://1drv.ms/b/c/06f6a288e5d582f2/IQRL18JS_1pHTpmYnjKFNdIvAW3GrBmqCXBUZaR4s5PIQYE',
  },
  {
    id: 'cox-automotive',
    company: 'Cox Automotive',
    tags: ['#B2B', '#CustomerService', '#Automotive'],
    projectTitle: 'Enterprise Data Export',
    description: 'Streamlining data exports for enterprise clients, reducing friction for B2B workflows.',
    metrics: [
      { value: '100%', label: 'Task Completion' },
      { value: '+40%', label: 'Workflow Efficiency' },
      { value: '$3M', label: 'Cost Savings' },
    ],
    screenshot: '/assets/screenshot-cox.png',
    screenshotAlt: 'Enterprise data export interface showing inventory management table',
    url: 'https://1drv.ms/b/c/06f6a288e5d582f2/IQSA1tJky31aQJxIXYoHiW-pATzr6yqHfrJphVIvh9yYxlU'
  },
  {
    id: 'nec',
    company: 'NEC',
    tags: ['#ProductDesign', '#Desktop & Kiosk', '#PublicSafety'],
    projectTitle: 'Passenger Verification Kiosk',
    description: 'Designing an efficient TSA and passenger security kiosk interface.',
    metrics: [
      { value: '+33%', label: 'Operational Efficiency' },
      { value: '+30%', label: 'Verification Rate' },
      { value: '+99.98', label: 'Accuracy' },
    ],
    screenshot: '/assets/screenshot-nec.png',
    screenshotAlt: 'Passenger verification kiosk showing ID document capture interface',
    url: 'https://1drv.ms/b/c/06f6a288e5d582f2/IQRZkFKfTynNSZZf5e5I-m3MAXkMzubPL0O1sQf8gQpvxgs'
  },
];
