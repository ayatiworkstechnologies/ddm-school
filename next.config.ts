import type { NextConfig } from "next";
const config: NextConfig = {
  // 90 is for the large home page banners, 75 for everything else
  images: { qualities: [75, 90] },
};
export default config;
