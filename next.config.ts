import type { NextConfig } from "next";

const config: NextConfig = {
  // Photography is served and resized by the Unsplash CDN, so Next only builds the srcset.
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
  devIndicators: false,
};

export default config;
