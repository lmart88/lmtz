export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  company: string;
  tags: string[];
  projectTitle: string;
  description: string;
  metrics: Metric[];
  screenshot: string;
  demoVideo: string;
  screenshotAlt: string;
  url: string;
}
