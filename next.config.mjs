/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    // Modern formats first — Next serves these to browsers that support them,
    // which is one of the cheapest LCP wins available.
    formats: ['image/avif', 'image/webp'],
  },

  async redirects() {
    return [
      {
        // Case studies now live at /work. Permanent (308) so search engines
        // transfer ranking from the old URL instead of treating it as new.
        source: '/projects',
        destination: '/work',
        permanent: true,
      },
      {
        // Case study slug was renamed; keep the old URL's ranking and links.
        source: '/work/mohak-the-vibe',
        destination: '/work/mohakthevibe',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
