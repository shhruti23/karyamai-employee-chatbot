/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'standalone', // Required for Docker deployment
    basePath: '/app', // Required because nginx serves frontend under /app path
    assetPrefix: '/app', // Ensures static assets are loaded from /app/_next/
};

export default nextConfig;

