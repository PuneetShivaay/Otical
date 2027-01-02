import { site } from '@/data/site';
import { caseStudies, caseStudyHref } from '@/data/caseStudies';
import { tools } from '@/data/tools';

/**
 * Project demo videos, read live from the Otical YouTube playlist.
 *
 * Nothing about a video is stored in this repo: title, description and
 * thumbnail are edited on YouTube and appear here within a day.
 *
 * Source is the playlist's public RSS feed rather than the YouTube Data API —
 * no API key, no quota. Trade-offs: the feed is undocumented by Google, and it
 * returns at most the 15 newest videos.
 *
 * Refreshed daily. If a refresh throws, Next keeps serving the last good
 * render, so a YouTube outage never blanks the page.
 */
export const playlistUrl = `https://www.youtube.com/playlist?list=${site.youtubePlaylistId}`;

const feedUrl = `https://www.youtube.com/feeds/videos.xml?playlist_id=${site.youtubePlaylistId}`;

export async function getPlaylistVideos() {
  const response = await fetch(feedUrl, { next: { revalidate: 86400 } });
  if (!response.ok) {
    throw new Error(`YouTube playlist feed returned ${response.status}`);
  }

  const xml = await response.text();

  // The feed's shape is small and fixed, so a few regexes beat adding an XML
  // parser dependency.
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, entry]) => {
      const id = readTag(entry, 'yt:videoId');
      return {
        id,
        title: readTag(entry, 'media:title') || readTag(entry, 'title'),
        description: readTag(entry, 'media:description'),
        published: readTag(entry, 'published'),
        thumbnail:
          entry.match(/<media:thumbnail url="([^"]+)"/)?.[1] ??
          `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      };
    })
    .filter((video) => video.id)
    .sort((a, b) => b.published.localeCompare(a.published));
}

/**
 * Where a video leads on this site, worked out from YouTube data alone:
 *   - a case study whose live URL is in the video description, or whose
 *     client name is in the title;
 *   - otherwise a tool whose live URL is in the description.
 * Returns null when nothing matches — the video still shows, just unlinked.
 */
export function getVideoProject(video) {
  const title = video.title.toLowerCase();
  const text = `${title}\n${video.description.toLowerCase()}`;

  const study = caseStudies.find(
    (s) =>
      (s.liveUrl && text.includes(urlKey(s.liveUrl))) ||
      title.includes(s.client.toLowerCase())
  );
  if (study) {
    return { slug: study.slug, href: caseStudyHref(study.slug), label: 'Read the case study' };
  }

  // Longest match wins, so a tool at /password beats its parent site.
  const tool = tools
    .filter((t) => text.includes(urlKey(t.liveUrl)))
    .sort((a, b) => urlKey(b.liveUrl).length - urlKey(a.liveUrl).length)[0];
  if (tool) {
    return { slug: tool.slug, href: tool.liveUrl, label: `Try ${tool.title}` };
  }

  return null;
}

/** Newest video for a case study, or null. Videos arrive newest first. */
export function findCaseStudyVideo(videos, slug) {
  return videos.find((video) => getVideoProject(video)?.slug === slug) ?? null;
}

/**
 * VideoObject structured data — makes the video eligible for Google's video
 * results. Only emitted where the video is the page's main content.
 * https://developers.google.com/search/docs/appearance/structured-data/video
 */
export function videoSchema(video) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description || video.title,
    thumbnailUrl: video.thumbnail,
    uploadDate: video.published,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
  };
}

/** "https://www.petmets.in/" -> "petmets.in" — how a URL is written in a description. */
function urlKey(url) {
  const { host, pathname } = new URL(url);
  return `${host.replace(/^www\./, '')}${pathname.replace(/\/$/, '')}`.toLowerCase();
}

function readTag(xml, tag) {
  const match = xml.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return match ? decodeEntities(match[1].trim()) : '';
}

function decodeEntities(text) {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}
