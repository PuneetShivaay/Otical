import { CTABanner, DemoCard } from '@/components/sections';
import { Button, Container, Icon, Reveal, Section, SectionHeading } from '@/components/ui';
import { pageMetadata } from '@/lib/seo';
import { getPlaylistVideos, playlistUrl } from '@/lib/youtube';

export const metadata = pageMetadata({
  title: 'Project Demos',
  description:
    'Video walkthroughs of websites and apps built by Otical — real client projects and tools, recorded from the live products.',
  path: '/work/demos',
});

/** Re-reads the playlist daily. See lib/youtube.js. */
export const revalidate = 86400;

/**
 * Project demo videos.
 *
 * Everything shown comes from the YouTube playlist — to change a title,
 * description or thumbnail, edit the video on YouTube. A video links to its
 * case study or tool when its description contains that project's live URL
 * (or, for case studies, its title contains the client name).
 *
 * No VideoObject schema here: Google only shows video results for a page
 * whose main content is that one video. That schema lives on the case study
 * pages instead.
 */
export default async function DemosPage() {
  const videos = await getPlaylistVideos();

  return (
    <>
      {/* Button sits beside the heading on desktop, below it on smaller screens. */}
      <Container className="pt-32 sm:pt-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            as="h1"
            eyebrow="Demos"
            title="See the work running"
            description="Short walkthroughs of sites and apps we've built, recorded from the live products."
          />
          <Button href={playlistUrl} variant="secondary">
            Watch on YouTube
            <Icon name="ExternalLink" size={16} />
          </Button>
        </div>
      </Container>

      <Section spacing="default">
        {videos.length === 0 ? (
          <p className="text-fg-muted">Demos are on the way.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video, index) => (
              <Reveal key={video.id} delay={(index % 3) * 0.06}>
                <DemoCard
                  video={video}
                  priority={index < 3}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <CTABanner />
    </>
  );
}
