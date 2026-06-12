import { projects } from '../../data/projects';
import { ProjectCard } from '../ui/ProjectCard';
import { ScrollReveal } from '../animations/ScrollReveal';

export function FeaturedWorkSection() {
  return (
    <section
      id="FeaturedWork"
      className="rounded-t-[112px] lg:px-24 lg:pr-0 md:px-16 md:pr-0 xs:px-8 xs:pr-0 sm:py-[64px] pt-14 pb-16 relative z-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none]"
    >
      <div className="mx-auto flex flex-col gap-8">
        <ScrollReveal>
          <div className="flex gap-2 items-center justify-center">
            <div className="flex flex-col gap-2 items-center justify-center flex-1">
              <h2 className="font-['Playfair_Display'] font-bold text-4xl leading-[48px] text-[var(--color-primary)] m-0 w-full">
                Featured Work
              </h2>
              <p className="font-['Lato'] text-xl leading-6 text-[var(--color-secondary)] m-0 w-full">
                10+ years leading end-to-end enterprise design initiatives across industries.              
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="flex gap-8 items-stretch w-full overflow-x-auto overflow-y-hidden py-1">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.15}>
              <ProjectCard project={project} highlighted={index === 0} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
