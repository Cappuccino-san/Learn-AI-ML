/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const repoBasePath = isGitHubPages ? '/Learn-AI-ML' : '';

const nextConfig = {
  reactStrictMode: true,
  output: isGitHubPages ? 'export' : 'standalone',
  basePath: repoBasePath,
  assetPrefix: repoBasePath || undefined,
  trailingSlash: isGitHubPages,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: repoBasePath,
  },
};

export default nextConfig;
