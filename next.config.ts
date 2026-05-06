import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optionnel : gardez vos headers d'avant si vous voulez, mais ajoutez les rewrites :
  async rewrites() {
    return [
      {
        source: "/api-backend/:path*",
        destination: "https://enzobourgin.fr/b2lp/api/:path*",
      },
    ];
  },
};

export default nextConfig;