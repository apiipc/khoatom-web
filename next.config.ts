import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: import.meta.dirname,
  async redirects() {
    return [
      { source: "/thong-so", destination: "/dich-vu", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "khoatom.io.vn" }],
        destination: "https://www.khoatom.io.vn/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
      },
    ],
  },
};

export default nextConfig;
