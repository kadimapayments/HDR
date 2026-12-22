import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/manufacturers/windsor", destination: "/manufacturers", permanent: true },
    ];
  },
};

export default nextConfig;
