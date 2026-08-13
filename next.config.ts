import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/where-we-work", destination: "/our-network", permanent: true },
      {
        source: "/where-we-work/united-states",
        destination: "/our-network/america",
        permanent: true,
      },
      {
        source: "/where-we-work/:slug",
        destination: "/our-network/:slug",
        permanent: true,
      },
      {
        source: "/programs/angelminds-academy",
        destination: "/programs/angelminds",
        permanent: true,
      },
    ];
  },
  /* config options here */
};

export default nextConfig;
