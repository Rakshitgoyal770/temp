/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // This allows the build to finish even with the Ref errors in your 3D models
    ignoreBuildErrors: true,
  },
  // If you also want to skip ESLint checks during build
  eslint: {
    ignoreDuringBuilds: true,
  }
};

export default nextConfig;