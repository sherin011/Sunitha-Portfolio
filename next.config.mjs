/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  outputFileTracingRoot: process.cwd(),
  images: { unoptimized: true },
  output: 'export',
}
export default nextConfig
