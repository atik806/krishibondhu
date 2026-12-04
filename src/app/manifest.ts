import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KrishiBondhu · কৃষিবন্ধু",
    short_name: "KrishiBondhu",
    description: "A digital companion for farmers: offline Bangla crop-disease diagnosis and weather-smart advice.",
    start_url: "/app/",
    display: "standalone",
    background_color: "#faf7ef",
    theme_color: "#14532d",
    lang: "bn",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
