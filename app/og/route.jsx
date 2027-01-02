import { ImageResponse } from 'next/og';
import { site } from '@/data/site';

/**
 * Default social preview image (1200×630), used by lib/seo.js.
 *
 * Generated rather than a hand-made PNG so the copy can never drift from
 * data/site.js. ImageResponse sends a one-year immutable Cache-Control in
 * production, so the CDN renders it once.
 *
 * Edge runtime: the Node build of next/og fails to prerender on Windows
 * (it resolves its bundled font through a file:// URL), breaking local builds.
 *
 * Colours are the dark-theme tokens from globals.css — ImageResponse can't
 * read CSS variables, so they are repeated here.
 */
export const runtime = 'edge';

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#08080a',
          color: '#fafafc',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: 'linear-gradient(135deg, #ff3131, #ff914c)',
            }}
          />
          <div style={{ fontSize: 44, fontWeight: 700 }}>{site.name}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 960 }}>
            {site.positioning}
          </div>
          <div style={{ fontSize: 30, color: '#a3a3af', maxWidth: 960 }}>
            Web · Mobile · Design · AI · Cloud · Security
          </div>
        </div>

        <div style={{ height: 6, width: 160, background: '#ff3131' }} />
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
