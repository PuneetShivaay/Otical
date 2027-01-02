import { caseStudies, caseStudyHref, getServiceBySlug } from '@/data';
import { CTABanner, LatestDemos } from '@/components/sections';
import {
  Badge,
  Card,
  Container,
  Icon,
  Reveal,
  Section,
  SectionHeading,
} from '@/components/ui';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Work',
  description:
    'Selected projects from Otical — web and mobile products, design, and the infrastructure behind them.',
  path: '/work',
});

/** LatestDemos reads the YouTube playlist; re-check it daily. */
export const revalidate = 86400;

export default function WorkPage() {
  return (
    <>
      <Container className="pt-32 pb-4 sm:pt-40">
        <SectionHeading
          as="h1"
          eyebrow="Work"
          title="Projects we've delivered"
          description="A selection of the products we've designed, built and continue to support."
        />
      </Container>

      <LatestDemos />

      <Section spacing="default" className="pt-8 lg:pt-10">
        <SectionHeading eyebrow="Case studies" title="How we solved it" />
        {caseStudies.length === 0 ? (
          <p className="mt-10 text-fg-muted">Case studies are on the way.</p>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((study, index) => (
              <Reveal key={study.slug} delay={index * 0.06}>
                <Card href={caseStudyHref(study.slug)} className="group h-full">
                  <div className="flex flex-wrap gap-2">
                    {study.services.map((slug) => (
                      <Badge key={slug}>{getServiceBySlug(slug)?.title ?? slug}</Badge>
                    ))}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-fg">{study.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {study.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                    Read the case study
                    <Icon
                      name="ArrowRight"
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </Card>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <CTABanner />
    </>
  );
}
