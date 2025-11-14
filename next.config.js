/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  images: {
    domains: [],
  },
  // Performance optimizations
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Optimize bundle size
  compiler: {
    // Temporarily disable console removal for debugging
    removeConsole: false,
    // removeConsole: process.env.NODE_ENV === 'production' ? {
    //   exclude: ['error', 'warn'],
    // } : false,
  },
  // Note: Network optimizations are handled at the HTTP client level
  // (Supabase, OpenAI clients handle their own connection pooling)
  // Use webpack instead of Turbopack (for custom webpack config)
  turbopack: {},
  // Optimize webpack
  webpack: (config, { isServer }) => {
    // Optimize bundle splitting
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            default: false,
            vendors: false,
            // Vendor chunk
            vendor: {
              name: 'vendor',
              chunks: 'all',
              test: /node_modules/,
              priority: 20,
            },
            // Common chunk
            common: {
              name: 'common',
              minChunks: 2,
              chunks: 'all',
              priority: 10,
              reuseExistingChunk: true,
              enforce: true,
            },
          },
        },
      }
    }
    // Optimize memory usage
    config.optimization = {
      ...config.optimization,
      usedExports: true,
      sideEffects: false,
    }
    return config
  },
}

module.exports = nextConfig




