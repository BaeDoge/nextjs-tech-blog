/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx'],
  // The Open Graph image route reads these fonts at runtime. Include them in
  // the route's Vercel function trace so deployed requests do not fail with ENOENT.
  outputFileTracingIncludes: {
    '/[category]/[slug]/opengraph-image': [
      './public/fonts/NotoSansKR-Regular.ttf',
      './public/fonts/NotoSansKR-Bold.ttf',
    ],
  },
  async redirects() {
    return [
      ...['paper-review-20261106-091633', 'paper-review-20261106-092339',
        'paper-review-20261106-093914', 'paper-review-20261106-094242'].map((slug) => ({
        source: `/troubleshooting/${slug}`,
        destination: `/paper/${slug}`,
        permanent: true,
      })),
    ];
  },
};
export default nextConfig;
