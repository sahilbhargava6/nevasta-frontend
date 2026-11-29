import type { NextConfig } from "next";

// When the API lives on another site (e.g. a free Render backend while the
// website is on Vercel), browsers treat its sign-in cookie as third-party and
// drop it. Set API_PROXY_TARGET to the API's address (https://xxx.onrender.com)
// and NEXT_PUBLIC_API_URL to this website's own /api/v1: the website then
// forwards API calls, so the cookie belongs to the website's domain.
const apiProxyTarget = process.env.API_PROXY_TARGET?.trim().replace(/\/+$/, "");

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async rewrites() {
    if (!apiProxyTarget) return [];
    return [
      { source: "/api/v1/:path*", destination: `${apiProxyTarget}/api/v1/:path*` },
      { source: "/sanctum/:path*", destination: `${apiProxyTarget}/sanctum/:path*` },
    ];
  },
};

export default nextConfig;
