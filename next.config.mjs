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
    const paperArticles = [
      'paper-review-20261106-091633',
      'paper-review-20261106-092339',
      'paper-review-20261106-093914',
      'paper-review-20261106-094242',
    ];

    const categoryMoves = [
      { from: 'moonray', fromCategory: 'troubleshooting', toCategory: 'opensource' },
      { from: 'ssl-tls-wolfssl', fromCategory: 'troubleshooting', toCategory: 'opensource' },
      { from: 'realms-cg-llm', fromCategory: 'troubleshooting', toCategory: 'paper' },
    ];

    return [
      ...paperArticles.map((slug) => ({
        source: `/troubleshooting/${slug}/:path*`,
        destination: `/paper/${slug}/:path*`,
        permanent: true,
      })),
      ...categoryMoves.map(({ from, fromCategory, toCategory }) => ({
        source: `/${fromCategory}/${from}/:path*`,
        destination: `/${toCategory}/${from}/:path*`,
        permanent: true,
      })),
      {
        source: '/en/index',
        destination: '/en',
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
