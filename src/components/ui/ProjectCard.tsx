import { motion } from 'framer-motion';
import type { Project } from '../../types';
import { MetricBadge } from './MetricBadge';

interface ProjectCardProps {
  project: Project;
  highlighted?: boolean;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{
        border: '1px solid #21f4ff',
        background: 'rgba(10, 17, 20, 1)',
      }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="bg-[rgba(10,17,20,0.7)] border border-[rgba(74,99,113,0.5)] rounded-[24px] flex flex-col h-full md:w-[536px] xs:w-[352px] p-6 group"
    >
      {/* Image block */}
      <a href={project.url} target="_blank" rel="noopener noreferrer">
        <div className="relative w-full h-[300px] overflow-hidden bg-gradient-to-r from-[#35e1bc] to-[#29d0ef] p-6 rounded-t-[16px] flex-shrink-0 opacity-70 group-hover:opacity-100 group-hover:translate-y-[-4px] group-hover:transition-transform duration-200 group-hover:transition-opacity duration-200">
          {/* The image is intentionally oversized and positioned to create a dynamic, off-center effect */}
          <div className="absolute inset-[24px_0_0_24px] rounded-t-[4px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
            <motion.img
              src={project.screenshot}
            alt={project.screenshotAlt}
            loading="lazy"
            // whileHover={{ height: '150%' }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute top-0 left-0 w-[115%] h-[160%] object-cover object-top-left"
          />
        </div>
      </div>

      <div className="py-8 xs:px-0 flex flex-col gap-4 flex-1">
        <div className="flex flex-col gap-2">
          <div className="flex items-center flex-wrap gap-2 font-['Lato'] text-[16px] text-[#8db5ca]">
            <span className="font-bold opacity-80">{project.company}</span>
            <span className="opacity-80">/</span>
            <div className="flex flex-wrap shrink-0 gap-1">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <h3 className="font-['Playfair_Display'] font-bold text-[32px] leading-10 text-white m-0">
            {project.projectTitle}
          </h3>

          <p className="font-['Lato'] font-normal text-[18px] leading-6 text-[#8db5ca] m-0">
            {project.description}
          </p>
        </div>

        <div className="flex sm:flex-col md:flex-row gap-6 justify-between items-start pt-2 flex-wrap">
          {project.metrics.map((metric) => (
            <MetricBadge key={metric.label} value={metric.value} label={metric.label} />
          ))}
        </div>
      </div>
    </a>
    </motion.div>
  );
}
