import Link from 'next/link';
import { Icon, YouTubeEmbed } from '@/components/ui';
import { getVideoProject } from '@/lib/youtube';

/**
 * One demo video card — shared by /work/demos and the LatestDemos row on
 * /work, so the two never drift apart.
 *
 * `compact` drops the description: on /work the cards sit above the case
 * studies and should stay short.
 * `headingAs` keeps the outline correct — h2 on /work/demos, where the cards
 * are the page's top level, h3 under the LatestDemos heading.
 */
export default function DemoCard({
  video,
  compact = false,
  headingAs: Heading = 'h2',
  sizes,
  priority = false,
}) {
  const project = getVideoProject(video);
  const isExternal = project?.href.startsWith('http');

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface">
      <YouTubeEmbed
        id={video.id}
        title={video.title}
        thumbnail={video.thumbnail}
        sizes={sizes}
        priority={priority}
        className="border-b border-border-subtle"
      />
      <div className={compact ? 'flex flex-1 flex-col p-5' : 'flex flex-1 flex-col p-6'}>
        <time
          dateTime={video.published}
          className="text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle"
        >
          {new Date(video.published).toLocaleDateString('en-IN', {
            month: 'short',
            year: 'numeric',
          })}
        </time>
        <Heading
          className={
            compact
              ? 'mt-2 line-clamp-2 font-semibold leading-snug text-fg'
              : 'mt-2 text-lg font-semibold text-fg'
          }
        >
          {video.title}
        </Heading>
        {!compact && video.description && video.description !== video.title && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-fg-muted">
            {video.description}
          </p>
        )}
        {project && (
          <Link
            href={project.href}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-brand"
          >
            {project.label}
            <Icon
              name="ArrowRight"
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        )}
      </div>
    </article>
  );
}
