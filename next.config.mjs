/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Disable Next.js development indicators completely
  devIndicators: false,
  // Disable development overlays
  experimental: {
    optimizeCss: false,
  },
}

export default nextConfig
