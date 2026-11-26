import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // localStorage + client auth: Cache Components / Instant Nav kerak emas
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
