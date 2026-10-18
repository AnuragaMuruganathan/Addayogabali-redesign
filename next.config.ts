import type { NextConfig } from "next";

const toHome = ["checkout", "my-account", "my-account-2", "author-page", "newsletter", "image-credits"];

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    // WebP only: AVIF would double the variants Vercel optimizes and stores for every image.
    formats: ["image/webp"],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920],
    // One quality level, so a ?q= param can't create extra variants.
    qualities: [75],
    minimumCacheTTL: 2678400, // 31 days, so variants aren't re-optimized every few hours
  },
  async redirects() {
    return [
      ...toHome.map((s) => ({ source: `/${s}/`, destination: "/", permanent: true })),
      { source: "/shop/", destination: "/yoga-mats-for-sale/", permanent: true },
      { source: "/our-yoga-teachers/", destination: "/our-yoga-teachers-in-bali/", permanent: true },
      { source: "/private-yoga-classes/", destination: "/private-yoga-bali/", permanent: true },
      { source: "/events/", destination: "/events-and-workshops/", permanent: true },
      { source: "/services/:path*", destination: "/", permanent: true },
      { source: "/product/:path*", destination: "/yoga-mats-for-sale/", permanent: true },
      { source: "/cmsms_profile/:path*", destination: "/our-yoga-teachers-in-bali/", permanent: true },
    ];
  },
};

export default nextConfig;
