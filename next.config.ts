import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes:  [16, 32, 64, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year
    dangerouslyAllowSVG: false,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "@react-three/fiber",
      "@react-three/drei",
      "three",
    ],
  },
};

export default nextConfig;

// Bypasses Next.js CommonJS transpilation for ESM-only packages in next.config.ts
const importESM = new Function("specifier", "return import(specifier)");
importESM('@opennextjs/cloudflare')
  .then((m: { initOpenNextCloudflareForDev: () => void }) => m.initOpenNextCloudflareForDev())
  .catch((err: unknown) => console.error("Failed to initialize OpenNext Cloudflare for dev:", err));
