/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ SEO OPTIMIZATIONS
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  
  // ✅ IMAGE OPTIMIZATION (Performance)
  images: {
    domains: ['your-domain.com'], // Add your domain here
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128],
  },
  
  // ✅ REDIRECTS FOR SEO
  async redirects() {
    return [
      {
        source: '/old-page',
        destination: '/new-page',
        permanent: true,
      },
    ];
  },
  
  // ✅ HEADERS FOR SEO AND SECURITY
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
  
  // ✅ BUILD ERROR HANDLING
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // ✅ REACT STRICT MODE
  reactStrictMode: true,
};

export default nextConfig;