import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/rehber/randevu-hatirlatma-mesaji-ornekleri",
        destination: "/blog/randevuya-gelmeme-oranini-azaltmanin-yollari",
        permanent: true,
      },
      {
        source: "/rehber/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/rehber",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
