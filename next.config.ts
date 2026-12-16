import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ceo-saju.vercel.app 으로 들어오면 첫 화면을 CEO 사주 궁합 페이지로
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [{ type: "host", value: "ceo-saju.vercel.app" }], destination: "/ceo-saju.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
