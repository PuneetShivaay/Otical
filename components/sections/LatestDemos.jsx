import { Button, Icon, Reveal, Section, SectionHeading } from '@/components/ui';
import { getPlaylistVideos } from '@/lib/youtube';
import DemoCard from './DemoCard';

/**
 * The three newest demo videos, with a link to the full /work/demos page.
 *
 * Renders nothing when the playlist is empty or YouTube can't be reached —
 * the case studies below are the page's main content, and must never fail
 * because of a video row.
 */
export default async function LatestDemos() {
  const videos = await getPlaylistVideos().catch(() => []);
  if (videos.length === 0) return null;

  return (
    <Section spacing="sm">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Demos"
          title="See the work running"
          description="Short walkthroughs recorded from the live products."
        />
        <Button href="/work/demos" variant="secondary">
          <Icon name="Play" size={16} />
          See all demos
        </Button>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {videos.slice(0, 3).map((video, index) => (
          <Reveal key={video.id} delay={index * 0.06}>
            <DemoCard
              video={video}
              compact
              headingAs="h3"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
