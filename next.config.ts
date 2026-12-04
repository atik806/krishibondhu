import type { NextConfig } from "next";

// Round 1 rule (Aethermind 2026 §3.2, §5.3): this repo may only hold a STATIC
// frontend mockup until Dec 11, 12:00 PM. `output: "export"` makes `next build`
// emit plain HTML/CSS/JS and fail if any server feature (API route, server action)
// is added.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
