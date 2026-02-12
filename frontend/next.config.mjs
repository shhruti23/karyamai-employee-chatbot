/** @type {import('next').NextConfig} */
const isProduction = process.env.NODE_ENV === 'production';

const nextConfig = {
    output: 'standalone', // Required for Docker deployment
    devIndicators: false, // Disable the floating N indicator
    // Only use basePath and assetPrefix in production (for nginx routing)
    // In development, serve from root for easier local access
    ...(isProduction && {
        basePath: '/app',
        assetPrefix: '/app',
    }),
};

export default nextConfig;

