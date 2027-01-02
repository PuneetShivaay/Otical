'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import Icon from './Icon';

/**
 * Click-to-play YouTube video.
 *
 * Shows the thumbnail and loads the real player only when clicked. A YouTube
 * iframe pulls in ~0.5–1 MB of script on load; a page of them would undo the
 * site's performance work for videos most visitors never play.
 * https://developer.chrome.com/docs/lighthouse/performance/third-party-facades
 *
 * youtube-nocookie.com: no YouTube cookies are set until the visitor presses
 * play.
 */
export default function YouTubeEmbed({
  id,
  title,
  thumbnail,
  sizes = '(min-width: 640px) 50vw, 100vw',
  priority = false,
  className,
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cn('relative aspect-video overflow-hidden bg-surface-2', className)}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0"
        >
          {/* unoptimized: YouTube's CDN already serves a small JPEG, so the
              optimizer adds a server hop and Vercel image quota for little gain. */}
          <Image
            src={thumbnail}
            alt=""
            fill
            sizes={sizes}
            priority={priority}
            unoptimized
            className="object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/25">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
              <Icon name="Play" size={26} className="ml-1 fill-current" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
