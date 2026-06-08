import { ScrollReveal } from '../animations/ScrollReveal';
import { UsabilityIcon } from '../icons/UsabilityIcon';
import { DesignIcon } from '../icons/DesignIcon';
import { SupportIcon } from '../icons/SupportIcon';
import { StepOneIcon } from '../icons/StepOneIcon';
import { StepTwoIcon } from '../icons/StepTwoIcon';
import { StepThreeIcon } from '../icons/StepThreeIcon';
import { MasonsLogo } from '../logos/MasonsLogo';
import { UptownDogLogo } from '../logos/UptownDogLogo';
import { MezaLawFirmLogo } from '../logos/MezaLawFirmLogo';
import { PrecisionContactLogo } from '../logos/PrecisionContactLogo';

interface Service {
  title: string;
  icon: React.ReactNode;
  what: string;
  who: string;
  price: string;
  width?: string;
  height?: string;
}

const services: Service[] = [
  {
    title: 'Usability Audit',
    icon: <UsabilityIcon className="w-full h-full" />,
    what: 'A detailed PDF report highlighting usability issues and quick fixes for your website or app. Includes a Loom video walkthrough.',
    who: 'Any business with a digital product that feels clunky or underperforms.',
    price: '$500',
  },
  {
    title: 'Web/App Design',
    icon: <DesignIcon className="w-full h-full text-[var(--color-accent)]" />,
    what: 'A redesigned website/app or just a landing page. Optimized to turn visitors into leads or customers.',
    who: 'Business looking to get measurable ROI from their digital customer touch points.',
    price: '$1500',
  },
  {
    title: 'UX/UI Services',
    icon: <SupportIcon className="w-full h-full text-[var(--color-accent)]" />,
    what: 'As needed full UX/UI design services with weekly calls, chat access, UX assets, mockups, developer handoff support.',
    who: 'Business in need of consistent UX support small budgets.',
    price: '$75hr',
  },
];

export function FreelanceSection() {
  return (
    <section
      id="Freelance"
      className="lg:px-24 md:px-16 xs:px-8 pt-14 pb-16 relative z-10"
    >
      <div className="mx-auto flex flex-col gap-8">
        {/* Header */}
        <ScrollReveal>
          <div className="flex gap-2 items-center justify-between">
            <div className="flex flex-col gap-2 items-center justify-center flex-1">
              <h2 className="font-['Playfair_Display'] font-bold text-4xl leading-[48px] text-[var(--color-primary)] m-0 w-full">
                Hire me
              </h2>
              <p className="font-['Lato'] text-xl leading-6 text-[var(--color-secondary)] m-0 w-full">
                I offer simple and transparent services built around your needs.
              </p>
            </div>
            <a
              href="mailto:hello@lmtz.me"
              className="gradient-bg self-end inline-flex items-center justify-center px-6 py-3 rounded-[32px] font-['Lato'] font-bold text-base leading-6 text-[#000d25] no-underline whitespace-nowrap transition-all duration-200 hover:brightness-110 flex-shrink-0"
            >
              Book a Call
            </a>
          </div>
        </ScrollReveal>

        {/* Services Cards */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-col lg:flex-row gap-6 items-stretch w-full overflow-x-auto py-1">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[var(--color-container)]/60 border border-[var(--color-border)] rounded-[24px] flex flex-col gap-4 p-8 w-full"
              >
                <div className="w-16 h-16 text-[var(--color-accent)] transition-colors duration-300 ease-in-out">
                  {service.icon}
                </div>

                <div className="flex flex-col gap-6 flex-1 justify-between">
                  <div className="flex flex-col gap-4">
                    <h3 className="font-['Playfair_Display'] font-bold text-3xl leading-10 text-[var(--color-primary)] m-0">
                      {service.title}
                    </h3>

                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-1">
                        <p className="font-['Lato'] font-bold text-lg text-[var(--color-primary)] m-0">
                          What you get:
                        </p>
                        <p className="font-['Lato'] text-lg text-[var(--color-secondary)] m-0">
                          {service.what}
                        </p>
                      </div>

                      <div className="flex flex-col gap-1">
                        <p className="font-['Lato'] font-bold text-lg text-[var(--color-primary)] m-0">
                          Who it's for:
                        </p>
                        <p className="font-['Lato'] text-lg text-[var(--color-secondary)] m-0">
                          {service.who}
                        </p>
                      </div>
                    </div>
                  </div>


                  <div className="flex justify-between gap-2 items-center">
                    <div className="flex flex-col">
                      <p className="font-['Lato'] text-md text-secondary m-0">
                        Starting at
                      </p>
                      <p className="font-['Lato'] font-bold text-xl text-primary m-0">
                        {service.price}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* How It Works */}
        <ScrollReveal delay={0.2}>
          <div className="bg-[var(--color-container)]/60 border border-[var(--color-border)] rounded-[24px] p-8">
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-center justify-center">
                <div className="h-px flex-1 bg-[var(--color-border)]/50 rounded-[3px]" />
                <h3 className="font-['Lato'] font-bold text-2xl text-[var(--color-primary)] m-0 whitespace-nowrap">
                  How it works
                </h3>
                <div className="h-px flex-1 bg-[var(--color-border)]/50 rounded-[3px]" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Step 1 */}
                <div className="flex flex-col gap-4">
                  <div className="w-14 h-14 text-[var(--color-accent)] transition-colors duration-300 ease-in-out">
                    <StepOneIcon className="w-full h-full" />
                  </div>
                  <div>
                    <p className="font-['Lato'] font-bold text-xl text-[var(--color-primary)] m-0">
                      Define Scope
                    </p>
                    <p className="font-['Lato'] text-lg text-[var(--color-secondary)] m-0">
                      We start by understanding your goals and what success looks like. Together, we agree on deliverables, timeline, and price — no surprises.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col gap-4">
                  <div className="w-14 h-14 text-[var(--color-accent)] transition-colors duration-300 ease-in-out">
                    <StepTwoIcon className="w-full h-full" />
                  </div>
                  <div>
                    <p className="font-['Lato'] font-bold text-xl text-[var(--color-primary)] m-0">
                      Execute & Assess
                    </p>
                    <p className="font-['Lato'] text-lg text-[var(--color-secondary)] m-0">
                      I get to work. You get regular updates, and we review the work as milestones are completed to ensure it meets your goals.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col gap-4">
                  <div className="w-14 h-14 text-[var(--color-accent)] transition-colors duration-300 ease-in-out">
                    <StepThreeIcon className="w-full h-full" />
                  </div>
                  <div>
                    <p className="font-['Lato'] font-bold text-xl text-[var(--color-primary)] m-0">
                      Finalize & Delivery
                    </p>
                    <p className="font-['Lato'] text-lg text-[var(--color-secondary)] m-0">
                      You review the final work. I make the agreed revisions. Then I hand over everything. You walk away with a usable, professional product.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Brands I've Designed */}
        <ScrollReveal delay={0.3}>
          <div className="bg-[var(--color-container)]/60 border border-[var(--color-border)] rounded-[24px] p-8">
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-center justify-center mb-4">
                <div className="h-px flex-1 bg-[var(--color-border)]/50 rounded-[3px]" />
                <h3 className="font-['Lato'] font-bold text-2xl text-[var(--color-primary)] m-0 whitespace-nowrap">
                  Brands I've Designed
                </h3>
                <div className="h-px flex-1 bg-[var(--color-border)]/50 rounded-[3px]" />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6">
                <div className="text-secondary">
                  <MasonsLogo className="h-full w-auto" width="250" height="80" />
                </div>
                <div className="text-secondary">
                  <UptownDogLogo className="h-full w-auto" width="250" height="80" />
                </div>
                <div className="text-secondary">
                  <MezaLawFirmLogo className="h-full w-auto" width="250" height="80" />
                </div>
                <div className="text-secondary">
                  <PrecisionContactLogo className="h-full w-auto" width="250" height="80" />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
