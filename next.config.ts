import type { NextConfig } from "next";

const porchWithUtm = (medium: "icebreaker" | "nudge") =>
  `https://www.evergreen-reach.com/porch/:slug?utm_source=email&utm_medium=${medium}&utm_campaign=porch`;

const nextConfig: NextConfig = {
  images: {
    // Local assets in /public — no remote domains needed yet
  },
  async redirects() {
    return [
      {
        source: "/notes/how-to-set-holiday-hours-on-google-business-profile",
        destination: "/notes/set-your-holiday-hours-on-google",
        permanent: true,
      },
      {
        source: "/p/:slug/n",
        destination: porchWithUtm("nudge"),
        permanent: true,
      },
      {
        source: "/p/:slug",
        destination: porchWithUtm("icebreaker"),
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
