import { projects } from '../../data/projects';
import { ProjectCard } from '../ui/ProjectCard';
import { ScrollReveal } from '../animations/ScrollReveal';

export function FeaturedWorkSection() {
  return (
    <section
      id="featured-work"
      className="rounded-t-[112px] lg:px-24 lg:pr-0 md:px-16 md:pr-0 xs:px-8 xs:pr-0 sm:py-[64px] pt-14 pb-16 relative z-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none]"
    >
      <div className="mx-auto flex flex-col gap-8">
        <ScrollReveal>
          <h2 className="font-['Playfair_Display'] font-bold text-[32px] leading-10 text-[var(--color-primary)] m-0">
            Featured Work
          </h2>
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
