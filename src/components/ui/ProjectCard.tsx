import { motion } from 'framer-motion';
import type { Project } from '../../types';
import { MetricBadge } from './MetricBadge';

interface ProjectCardProps {
  project: Project;
  highlighted?: boolean;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a href={project.url} target="_blank" rel="noopener noreferrer">
      <div className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-[24px] flex flex-col h-full md:w-[536px] xs:w-[352px] p-6 group duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)] hover:bg-[var(--color-background)]">
        {/* Image block */}
        <div className="relative w-full h-[300px] overflow-hidden gradient-bg p-6 rounded-t-[16px] flex-shrink-0 opacity-90 transition-all duration-300 ease-in-out group-hover:opacity-100">
          {/* The image is intentionally oversized and positioned to create a dynamic, off-center effect */}
          <div className="absolute inset-[24px_0_0_24px] rounded-t-[4px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
            <motion.img
              src={project.screenshot}
              alt={project.screenshotAlt}
              loading="lazy"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute top-0 left-0 w-[115%] h-[160%] object-cover object-top-left"
            />
            {/* <video 
              src={project.demoVideo} 
              width="100%" 
              height="auto" 
              controls={false}
              autoPlay 
              loop 
              muted 
              className="absolute top-0 left-0 w-[115%] h-[160%] object-cover object-top-left"
              // poster="/images/thumbnail.jpg"
            >
              Your browser does not support the video tag.
            </video> */}
          </div>
        </div>

        <div className="py-8 xs:px-0 flex flex-col gap-4 flex-1">
          <div className="flex flex-col gap-2">
            <div className="flex items-center flex-wrap gap-2 font-['Lato'] text-[16px] text-[var(--color-secondary)]">
              <span className="font-bold opacity-80">{project.company}</span>
              <span className="opacity-80">/</span>
              <div className="flex flex-wrap gap-1 shrink-0">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <h3 className="font-['Playfair_Display'] font-bold text-[32px] leading-10 text-[var(--color-primary)] m-0">
              {project.projectTitle}
            </h3>

            <p className="font-['Lato'] font-normal text-[18px] leading-6 text-[var(--color-secondary)] m-0">
              {project.description}
            </p>
          </div>

          <div className="flex xs:flex-col md:flex-row gap-6 justify-between items-start pt-2 flex-wrap">
            {project.metrics.map((metric) => (
              <MetricBadge key={metric.label} value={metric.value} label={metric.label} />
            ))}
          </div>
        </div>
      </div>
    </a>  
  );
}
